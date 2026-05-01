const express = require("express");
const path = require("path");
const app = express();
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());

const threats=[
  {id:"t001",name:"APT-29 Cozy Bear",type:"Nation State",severity:"Critical",target:"Financial Services",indicators:["185.220.101.34","evil-c2.example.com","SHA256:a1b2c3..."],ttps:["T1566","T1059","T1071"],lastSeen:"2026-05-20 14:32",confidence:95,status:"Active"},
  {id:"t002",name:"LockBit 3.0 Ransomware",type:"Ransomware",severity:"Critical",target:"Healthcare",indicators:["192.168.100.50","lockbit3.onion","SHA256:d4e5f6..."],ttps:["T1486","T1490","T1027"],lastSeen:"2026-05-20 12:15",confidence:88,status:"Contained"},
  {id:"t003",name:"Cryptojacking Campaign",type:"Cryptomining",severity:"High",target:"Cloud Infrastructure",indicators:["10.0.0.15","xmr-pool.example.com"],ttps:["T1496","T1053"],lastSeen:"2026-05-20 10:45",confidence:72,status:"Investigating"},
  {id:"t004",name:"Phishing Wave Q2-2026",type:"Phishing",severity:"Medium",target:"Enterprise Users",indicators:["phish-login.example.com","noreply@fake-bank.com"],ttps:["T1566.002","T1078"],lastSeen:"2026-05-19 16:30",confidence:81,status:"Monitoring"},
  {id:"t005",name:"DDoS Amplification",type:"DDoS",severity:"High",target:"E-commerce",indicators:["203.0.113.0/24"],ttps:["T1498"],lastSeen:"2026-05-19 09:00",confidence:65,status:"Mitigated"},
];

const alerts=[
  {severity:"Critical",message:"C2 beacon detected from 185.220.101.34 to internal host WKSTN-042 — possible APT-29 lateral movement",source:"EDR",time:"14:32:05",threat:"t001"},
  {severity:"Critical",message:"Ransomware behavior: mass file encryption detected on FS-03 (Healthcare VLAN)",source:"DLP",time:"14:28:12",threat:"t002"},
  {severity:"High",message:"Abnormal CPU usage on cloud-vm-07 — crypto mining signatures detected",source:"CloudWatch",time:"13:15:44",threat:"t003"},
  {severity:"Medium",message:"15 users clicked phishing link in email from fake-bank.com — credentials may be compromised",source:"Email Gateway",time:"12:45:00",threat:"t004"},
  {severity:"Info",message:"Firewall rule updated to block DDoS amplification subnet 203.0.113.0/24",source:"Firewall",time:"11:30:22",threat:"t005"},
];

const agents=[
  {name:"Threat Hunter",model:"MiMo V2.5 Pro",runs:1240,tokens:8200000,role:"Proactive threat hunting using MITRE ATT&CK framework and behavioral analytics"},
  {name:"Forensics Analyzer",model:"MiMo V2.5 Pro",runs:890,tokens:5400000,role:"Digital forensics analysis including memory dumps, log correlation, and artifact extraction"},
  {name:"Incident Responder",model:"MiMo V2.5",runs:560,tokens:3800000,role:"Automated incident response playbooks with containment and remediation steps"},
  {name:"Threat Intel",model:"MiMo V2.5",runs:430,tokens:2600000,role:"Threat intelligence enrichment from OSINT feeds and dark web monitoring"},
];

const stats={totalThreats:threats.length,criticalThreats:threats.filter(t=>t.severity==="Critical").length,totalAlerts:alerts.length,activeThreats:threats.filter(t=>t.status==="Active").length,totalTokens:agents.reduce((s,a)=>s+a.tokens,0)};

app.get("/",(req,res)=>res.render("dashboard",{threats,alerts,agents,stats}));
app.get("/threat/:id",(req,res)=>{const t=threats.find(x=>x.id===req.params.id);if(!t)return res.status(404).send("Not found");res.render("threat",{threat:t,alerts,agents});});
app.get("/api/threats",(req,res)=>res.json(threats));
app.get("/api/stats",(req,res)=>res.json(stats));
app.post("/api/analyze",(req,res)=>res.json({analysis:"AI Analysis: APT-29 (Cozy Bear) indicators correlate with known campaign targeting financial sector. The C2 beacon to WKSTN-042 suggests initial access via spear phishing. Lateral movement pattern matches T1021 (Remote Services). Recommend immediate isolation of WKSTN-042, credential reset for all users in the Finance OU, and full memory forensic collection.",recommendations:["Isolate WKSTN-042 from network immediately","Reset credentials for Finance OU users","Block 185.220.101.34 at perimeter firewall","Collect memory dump from WKSTN-042 for forensic analysis","Review email logs for spear phishing indicators"]}));

app.listen(5700,"0.0.0.0",()=>console.log("SentinelAI on :5700"));
