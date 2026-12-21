// REPLACE THIS WITH YOUR DEPLOYED GOOGLE APPS SCRIPT WEB APP URL
const API_URL = "https://script.google.com/macros/s/AKfycbzMh-s6ZfwDtjUWjL9MwkYN10AL89DBgq0zkCCxPoYAH5EOXhrtKzM9-GvthRmbMG8lZg/exec";

const COURIER_MASTER = {
  "Professional Courier": "https://www.tpcexpress.com/track-status/?awb=",
  "DTDC Courier": "https://www.dtdc.in/tracking/shipment-tracking.asp?no=",
  "ST Courier": "https://stcourier.com/track/shipment/",
  "India Post / Speed Post": "https://www.indiapost.gov.in/",
  "BlueDart": "https://www.bluedart.com/tracking?trackNo=",
  "Other (Manual)": ""
};

// CORS-safe POST helper for Google Apps Script Web App
async function apiCall(action, payload = {}, token = "") {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, payload, token })
  });
  return await res.json();
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.readAsDataURL(file);
    r.onload = () => resolve(r.result);
    r.onerror = (err) => reject(err);
  });
}

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
