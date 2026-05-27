const crypto = require("crypto");

const SHEET_ID = process.env.GOOGLE_SHEET_ID || "1zMcM81rg1zC9MJxXe4N4rIgTQYpbblUk3TGfMF-vQCk";
const SHEET_GID = Number(process.env.GOOGLE_SHEET_GID || "0");
const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_ROOT = "https://sheets.googleapis.com/v4/spreadsheets";

const HEADERS = [
  "접수일시(KST)",
  "기업명",
  "담당자명",
  "연락처",
  "업종",
  "상시근로자 수",
  "AI 관심 분야",
  "보유 데이터 및 문의 내용",
  "진단 요약",
  "기업 준비도 결과",
  "개인 역량 결과",
];

function setCors(response) {
  response.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function escapeSheetTitle(title) {
  return `'${String(title).replace(/'/g, "''")}'`;
}

function getKstTimestamp() {
  return new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Seoul",
  }).format(new Date());
}

function getServiceAccountConfig() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n");

  if (!email || !privateKey) {
    const error = new Error("Google Sheets connection is not configured.");
    error.statusCode = 500;
    error.code = "CONFIG_MISSING";
    throw error;
  }

  return { email, privateKey };
}

function validatePayload(payload) {
  const requiredFields = ["companyName", "managerName", "phone", "industry", "employees", "interest"];
  const missing = requiredFields.filter((field) => !String(payload[field] || "").trim());

  if (missing.length) {
    const error = new Error("Required fields are missing.");
    error.statusCode = 400;
    error.code = "VALIDATION_ERROR";
    error.fields = missing;
    throw error;
  }
}

function normalizePayload(payload) {
  const diagnosis = payload.diagnosis || {};
  return {
    companyName: String(payload.companyName || "").trim(),
    managerName: String(payload.managerName || "").trim(),
    phone: String(payload.phone || "").trim(),
    industry: String(payload.industry || "").trim(),
    employees: String(payload.employees || "").trim(),
    interest: String(payload.interest || "").trim(),
    message: String(payload.message || "").trim(),
    diagnosisSummary: String(diagnosis.summary || "진단 결과 미반영").trim(),
    companyDiagnosis: String(diagnosis.company || "").trim(),
    personalDiagnosis: String(diagnosis.personal || "").trim(),
  };
}

async function readJson(request) {
  if (request.body && typeof request.body === "object") {
    return request.body;
  }

  if (typeof request.body === "string") {
    return JSON.parse(request.body || "{}");
  }

  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");
  return rawBody ? JSON.parse(rawBody) : {};
}

async function getAccessToken() {
  const { email, privateKey } = getServiceAccountConfig();
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: email,
      scope: SHEETS_SCOPE,
      aud: TOKEN_URL,
      exp: now + 3600,
      iat: now,
    }),
  );
  const unsignedToken = `${header}.${claim}`;
  const signature = crypto.createSign("RSA-SHA256").update(unsignedToken).sign(privateKey);
  const assertion = `${unsignedToken}.${base64Url(signature)}`;

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error_description || data.error || "Failed to authorize Google Sheets.");
    error.statusCode = 502;
    error.code = "GOOGLE_AUTH_ERROR";
    throw error;
  }

  return data.access_token;
}

async function googleFetch(accessToken, path, options = {}) {
  const response = await fetch(`${API_ROOT}/${SHEET_ID}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error?.message || "Google Sheets request failed.");
    error.statusCode = response.status;
    error.code = "GOOGLE_SHEETS_ERROR";
    throw error;
  }

  return data;
}

async function getTargetSheetTitle(accessToken) {
  const spreadsheet = await googleFetch(accessToken, "?fields=sheets(properties(sheetId,title,index))");
  const sheets = spreadsheet.sheets || [];
  const target = sheets.find((sheet) => sheet.properties?.sheetId === SHEET_GID) || sheets[0];

  if (!target?.properties?.title) {
    const error = new Error("Target sheet was not found.");
    error.statusCode = 500;
    error.code = "SHEET_NOT_FOUND";
    throw error;
  }

  return target.properties.title;
}

async function ensureHeaderRow(accessToken, sheetTitle) {
  const sheetName = escapeSheetTitle(sheetTitle);
  const headerRange = `${sheetName}!A1:K1`;
  const existing = await googleFetch(accessToken, `/values/${encodeURIComponent(headerRange)}`);
  const firstRow = existing.values?.[0] || [];

  if (firstRow.length) {
    return;
  }

  await googleFetch(accessToken, `/values/${encodeURIComponent(headerRange)}?valueInputOption=USER_ENTERED`, {
    method: "PUT",
    body: JSON.stringify({ values: [HEADERS] }),
  });
}

async function appendApplicationRow(accessToken, sheetTitle, application) {
  const sheetName = escapeSheetTitle(sheetTitle);
  const appendRange = `${sheetName}!A1`;
  const row = [
    getKstTimestamp(),
    application.companyName,
    application.managerName,
    application.phone,
    application.industry,
    application.employees,
    application.interest,
    application.message,
    application.diagnosisSummary,
    application.companyDiagnosis,
    application.personalDiagnosis,
  ];

  return googleFetch(
    accessToken,
    `/values/${encodeURIComponent(appendRange)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      body: JSON.stringify({ values: [row] }),
    },
  );
}

module.exports = async function handler(request, response) {
  setCors(response);

  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }

  if (request.method !== "POST") {
    response.status(405).json({ ok: false, message: "Method not allowed." });
    return;
  }

  try {
    const payload = await readJson(request);
    validatePayload(payload);
    const application = normalizePayload(payload);
    const accessToken = await getAccessToken();
    const sheetTitle = await getTargetSheetTitle(accessToken);

    await ensureHeaderRow(accessToken, sheetTitle);
    await appendApplicationRow(accessToken, sheetTitle, application);

    response.status(200).json({ ok: true, message: "상담 신청이 저장되었습니다." });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    response.status(statusCode).json({
      ok: false,
      code: error.code || "SUBMIT_ERROR",
      message: statusCode >= 500 ? "상담 신청 저장 설정을 확인해 주세요." : error.message,
      fields: error.fields || undefined,
    });
  }
};
