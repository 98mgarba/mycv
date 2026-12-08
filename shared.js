// shared.js — flag definitions used by both student and instructor pages
const FLAGS = {
  xss:      { name: "XSS",                flag: "FLAG{xss_reflected_101}",             pts: 10 },
  sqli:     { name: "SQL Injection",      flag: "FLAG{sql_injection_101}",             pts: 10 },
  csrf:     { name: "CSRF",               flag: "FLAG{csrf_no_token}",                 pts: 10 },
  idor:     { name: "IDOR",               flag: "FLAG{idor_file_access}",              pts: 10 },
  access:   { name: "Broken Access Control", flag: "FLAG{broken_access_control_master}", pts: 10 },
  storage:  { name: "Insecure Storage",   flag: "FLAG{localstorage_admin}",            pts: 10 },
  redirect: { name: "Open Redirect",      flag: "FLAG{open_redirect_evil}",            pts: 10 },
  jwt:      { name: "JWT Forgery",        flag: "FLAG{jwt_alg_none}",                  pts: 10 },
  ssrf:     { name: "SSRF",               flag: "FLAG{ssrf_internal_access}",          pts: 10 },
  click:    { name: "Clickjacking",       flag: "FLAG{clickjacking_frame}",            pts: 10 }
};