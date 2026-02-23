import { useState, useEffect, useRef } from "react";

const M3 = {
  light: {
    primary: "#1B6EF3",
    onPrimary: "#FFFFFF",
    primaryContainer: "#D8E6FF",
    onPrimaryContainer: "#001945",
    secondary: "#535F70",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#D7E3F7",
    onSecondaryContainer: "#101C2B",
    tertiary: "#6B5778",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#F2DAFF",
    onTertiaryContainer: "#261431",
    error: "#BA1A1A",
    errorContainer: "#FFDAD6",
    background: "#F8F9FF",
    onBackground: "#191C20",
    surface: "#F8F9FF",
    onSurface: "#191C20",
    surfaceVariant: "#DFE2EB",
    onSurfaceVariant: "#43474E",
    outline: "#73777F",
    outlineVariant: "#C3C7CF",
    surfaceContainer: "#ECEEF5",
    surfaceContainerHigh: "#E6E8EF",
    surfaceContainerHighest: "#E1E3EA",
    surfaceContainerLow: "#F2F3FA",
    surfaceContainerLowest: "#FFFFFF",
    inverseSurface: "#2E3135",
    inverseOnSurface: "#F0F0F7",
    inversePrimary: "#ADC8FF",
    shadow: "rgba(0,0,0,0.15)",
    scrim: "rgba(0,0,0,0.32)",
  },
  dark: {
    primary: "#ADC8FF",
    onPrimary: "#002F6C",
    primaryContainer: "#004599",
    onPrimaryContainer: "#D8E6FF",
    secondary: "#BBС7DB",
    onSecondary: "#253141",
    secondaryContainer: "#3C4858",
    onSecondaryContainer: "#D7E3F7",
    tertiary: "#D6BEE4",
    onTertiary: "#3B2948",
    tertiaryContainer: "#523F5F",
    onTertiaryContainer: "#F2DAFF",
    error: "#FFB4AB",
    errorContainer: "#93000A",
    background: "#111318",
    onBackground: "#E2E2E9",
    surface: "#111318",
    onSurface: "#E2E2E9",
    surfaceVariant: "#43474E",
    onSurfaceVariant: "#C3C7CF",
    outline: "#8D9199",
    outlineVariant: "#43474E",
    surfaceContainer: "#1D2024",
    surfaceContainerHigh: "#282B2F",
    surfaceContainerHighest: "#333639",
    surfaceContainerLow: "#191C20",
    surfaceContainerLowest: "#0C0E13",
    inverseSurface: "#E2E2E9",
    inverseOnSurface: "#2E3135",
    inversePrimary: "#1B6EF3",
    shadow: "rgba(0,0,0,0.5)",
    scrim: "rgba(0,0,0,0.6)",
  },
};

const typeScale = {
  displayLarge: { size: "57px", weight: 400, lineHeight: "64px", tracking: "-0.25px" },
  displayMedium: { size: "45px", weight: 400, lineHeight: "52px", tracking: "0px" },
  displaySmall: { size: "36px", weight: 400, lineHeight: "44px", tracking: "0px" },
  headlineLarge: { size: "32px", weight: 400, lineHeight: "40px", tracking: "0px" },
  headlineMedium: { size: "28px", weight: 400, lineHeight: "36px", tracking: "0px" },
  headlineSmall: { size: "24px", weight: 400, lineHeight: "32px", tracking: "0px" },
  titleLarge: { size: "22px", weight: 400, lineHeight: "28px", tracking: "0px" },
  titleMedium: { size: "16px", weight: 500, lineHeight: "24px", tracking: "0.15px" },
  titleSmall: { size: "14px", weight: 500, lineHeight: "20px", tracking: "0.1px" },
  labelLarge: { size: "14px", weight: 500, lineHeight: "20px", tracking: "0.1px" },
  labelMedium: { size: "12px", weight: 500, lineHeight: "16px", tracking: "0.5px" },
  labelSmall: { size: "11px", weight: 500, lineHeight: "16px", tracking: "0.5px" },
  bodyLarge: { size: "16px", weight: 400, lineHeight: "24px", tracking: "0.5px" },
  bodyMedium: { size: "14px", weight: 400, lineHeight: "20px", tracking: "0.25px" },
  bodySmall: { size: "12px", weight: 400, lineHeight: "16px", tracking: "0.4px" },
};

const ICONS = {
  dashboard: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
  projects: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z",
  docs: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
  team: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  storage: "M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z",
  settings: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.21.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z",
  config: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
  cloud: "M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
  sync: "M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z",
  offline: "M23.64 7c-.45-.34-4.35-3-11.64-3-1.5 0-2.89.16-4.15.41L18.53 15.38C20.79 14.09 23.64 11.73 23.64 7zm-6.6 8.22L3.27 1.44 2 2.72l2.05 2.06C1.91 5.76.59 6.3 0 7c3.32 4 7.34 6.1 12 6.18L12 23.05l3-3v-4.45l6.4 6.4 1.27-1.27-5.63-5.51z",
  add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
  menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
  search: "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  notification: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
  close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  info: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  warning: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  vpn: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z",
  terminal: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 14l1.5-1.5L6 11l1.41-1.41L9.83 12l-2.42 2.41L6 13v1zm4 1h8v-2h-8v2z",
  gateway: "M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
  folder: "M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z",
  link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
  deploy: "M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z",
  expand: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z",
  chevron: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
};

function Icon({ path, size = 24, color = "currentColor", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
      <path d={path} />
    </svg>
  );
}

const PROJECTS = [
  { id: 1, name: "Nexus Cloud Platform", status: "active", progress: 72, team: 6, storage: "Cloud", priority: "high", lastSync: "2m ago", color: "#1B6EF3" },
  { id: 2, name: "Enterprise Gateway", status: "active", progress: 45, team: 4, storage: "Local+Cloud", priority: "high", lastSync: "5m ago", color: "#6B5778" },
  { id: 3, name: "DevOps Pipeline", status: "syncing", progress: 88, team: 3, storage: "Local", priority: "medium", lastSync: "Syncing...", color: "#535F70" },
  { id: 4, name: "Mobile SDK Alpha", status: "offline", progress: 31, team: 2, storage: "Local", priority: "low", lastSync: "2h ago", color: "#BA1A1A" },
  { id: 5, name: "Analytics Dashboard", status: "active", progress: 95, team: 5, storage: "Cloud", priority: "medium", lastSync: "1m ago", color: "#1B8C6E" },
];

const TEAM_MEMBERS = [
  { id: 1, name: "Alex Rivera", role: "Lead Architect", status: "online", avatar: "AR", projects: 4 },
  { id: 2, name: "Sam Chen", role: "DevOps Engineer", status: "online", avatar: "SC", projects: 3 },
  { id: 3, name: "Jordan Lee", role: "Full Stack Dev", status: "away", avatar: "JL", projects: 5 },
  { id: 4, name: "Morgan Kim", role: "Cloud Specialist", status: "offline", avatar: "MK", projects: 2 },
  { id: 5, name: "Taylor Moss", role: "Security Engineer", status: "online", avatar: "TM", projects: 3 },
];

const STORAGE_NODES = [
  { id: 1, name: "Primary Cloud", type: "cloud", provider: "AWS S3", used: 68, total: "5 TB", status: "healthy", latency: "12ms" },
  { id: 2, name: "Local NAS", type: "local", provider: "Local Device", used: 42, total: "2 TB", status: "healthy", latency: "1ms" },
  { id: 3, name: "Backup Cloud", type: "cloud", provider: "GCS", used: 31, total: "3 TB", status: "syncing", latency: "28ms" },
  { id: 4, name: "Edge Gateway", type: "gateway", provider: "On-premise", used: 55, total: "500 GB", status: "healthy", latency: "5ms" },
];

const DOCS = [
  { id: 1, name: "Architecture Overview", type: "doc", size: "2.4 MB", modified: "Today", location: "Cloud", shared: 4 },
  { id: 2, name: "API Reference v3", type: "doc", size: "8.1 MB", modified: "Yesterday", location: "Local+Cloud", shared: 12 },
  { id: 3, name: "Deployment Guide", type: "doc", size: "1.8 MB", modified: "3 days ago", location: "Cloud", shared: 6 },
  { id: 4, name: "Security Policies", type: "doc", size: "0.9 MB", modified: "1 week ago", location: "Local", shared: 2 },
  { id: 5, name: "Config Templates", type: "config", size: "0.3 MB", modified: "Today", location: "Cloud", shared: 8 },
  { id: 6, name: "Team Handbook", type: "doc", size: "3.2 MB", modified: "2 days ago", location: "Cloud", shared: 15 },
];

const CONFIGS = [
  { id: 1, name: "VS Code Workspace", app: "VS Code", synced: true, devices: 3, lastApplied: "2m ago" },
  { id: 2, name: "Git Global Config", app: "Git", synced: true, devices: 5, lastApplied: "1h ago" },
  { id: 3, name: "SSH Key Bundle", app: "SSH", synced: false, devices: 2, lastApplied: "Yesterday" },
  { id: 4, name: "Docker Compose Stack", app: "Docker", synced: true, devices: 4, lastApplied: "5m ago" },
  { id: 5, name: "Terminal Profile", app: "Zsh/Fish", synced: true, devices: 3, lastApplied: "Today" },
];

export default function NexusOS() {
  const [theme, setTheme] = useState("dark");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [syncStatus, setSyncStatus] = useState("online");
  const [selectedProject, setSelectedProject] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const c = M3[theme];

  useEffect(() => {
    const statuses = ["online", "syncing", "offline"];
    let i = 0;
    const iv = setInterval(() => {
      i = (i + 1) % statuses.length;
      if (Math.random() > 0.7) setSyncStatus(statuses[i]);
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  const navItems = [
    { id: "dashboard", label: "Overview", icon: ICONS.dashboard },
    { id: "projects", label: "Projects", icon: ICONS.projects },
    { id: "docs", label: "Documents", icon: ICONS.docs },
    { id: "team", label: "Team", icon: ICONS.team },
    { id: "storage", label: "Storage", icon: ICONS.storage },
    { id: "config", label: "Configs", icon: ICONS.config },
    { id: "deploy", label: "Deploy", icon: ICONS.deploy },
    { id: "settings", label: "Settings", icon: ICONS.settings },
  ];

  const syncColors = { online: "#1B8C6E", syncing: "#E6A817", offline: "#BA1A1A" };
  const syncIcons = { online: ICONS.cloud, syncing: ICONS.sync, offline: ICONS.offline };

  const ss = (styles) => ({ ...styles });

  const surfaceStyle = (level = 0) => {
    const surfaces = [c.surfaceContainerLowest, c.surfaceContainerLow, c.surfaceContainer, c.surfaceContainerHigh, c.surfaceContainerHighest];
    return { backgroundColor: surfaces[Math.min(level, 4)] };
  };

  const elevatedCard = {
    borderRadius: "16px",
    padding: "20px",
    ...surfaceStyle(2),
    boxShadow: theme === "dark" ? `0 2px 12px ${c.shadow}` : `0 1px 6px ${c.shadow}, 0 2px 4px rgba(0,0,0,0.08)`,
    border: `1px solid ${c.outlineVariant}30`,
    transition: "all 0.2s cubic-bezier(0.2, 0, 0, 1)",
  };

  const chip = (active, color) => ({
    display: "inline-flex", alignItems: "center", gap: "6px",
    padding: "6px 16px", borderRadius: "8px", cursor: "pointer",
    fontSize: "14px", fontWeight: 500, letterSpacing: "0.1px",
    backgroundColor: active ? (color || c.primaryContainer) : "transparent",
    color: active ? (color ? "#fff" : c.onPrimaryContainer) : c.onSurfaceVariant,
    border: active ? "none" : `1px solid ${c.outlineVariant}`,
    transition: "all 0.15s",
  });

  const progressBar = (val, color = c.primary) => (
    <div style={{ height: "6px", borderRadius: "3px", backgroundColor: c.outlineVariant + "50", overflow: "hidden" }}>
      <div style={{ width: `${val}%`, height: "100%", borderRadius: "3px", backgroundColor: color, transition: "width 0.6s cubic-bezier(0.2,0,0,1)" }} />
    </div>
  );

  const statusDot = (status) => {
    const colors = { active: "#1B8C6E", syncing: "#E6A817", offline: "#BA1A1A", online: "#1B8C6E", away: "#E6A817", healthy: "#1B8C6E" };
    return <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: colors[status] || c.outline, flexShrink: 0 }} />;
  };

  const renderDashboard = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Hero Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        {[
          { label: "Active Projects", value: "12", sub: "3 syncing", icon: ICONS.projects, color: c.primary },
          { label: "Team Members", value: "24", sub: "18 online", icon: ICONS.team, color: "#6B5778" },
          { label: "Storage Used", value: "68%", sub: "4.2 TB / 6.2 TB", icon: ICONS.storage, color: "#535F70" },
          { label: "Documents", value: "1,847", sub: "42 shared today", icon: ICONS.docs, color: "#1B8C6E" },
        ].map((stat, i) => (
          <div key={i} style={{ ...elevatedCard, cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
              <div style={{ padding: "10px", borderRadius: "12px", backgroundColor: stat.color + "20" }}>
                <Icon path={stat.icon} size={22} color={stat.color} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 10px", borderRadius: "20px", backgroundColor: c.primaryContainer + "60", fontSize: "11px", color: c.primary, fontWeight: 500 }}>
                ↑ 12%
              </div>
            </div>
            <div style={{ fontSize: "32px", fontWeight: 300, color: c.onSurface, lineHeight: 1 }}>{stat.value}</div>
            <div style={{ fontSize: "13px", color: c.onSurfaceVariant, marginTop: "4px", fontWeight: 500 }}>{stat.label}</div>
            <div style={{ fontSize: "11px", color: c.outline, marginTop: "2px" }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "20px" }}>
        {/* Recent Projects */}
        <div style={{ ...elevatedCard, padding: "0", overflow: "hidden" }}>
          <div style={{ padding: "20px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "16px", fontWeight: 500, color: c.onSurface }}>Recent Projects</div>
            <button onClick={() => setActiveNav("projects")} style={{ ...chip(false), fontSize: "12px", padding: "4px 12px" }}>View all</button>
          </div>
          <div>
            {PROJECTS.slice(0, 4).map((p, i) => (
              <div key={p.id} onClick={() => setSelectedProject(p)}
                style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: "16px", cursor: "pointer", borderTop: i > 0 ? `1px solid ${c.outlineVariant}30` : "none", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = c.surfaceContainerHigh}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: p.color + "25", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon path={ICONS.projects} size={18} color={p.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 500, color: c.onSurface, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                    {statusDot(p.status)}
                  </div>
                  {progressBar(p.progress, p.color)}
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: "15px", fontWeight: 500, color: c.onSurface }}>{p.progress}%</div>
                  <div style={{ fontSize: "11px", color: c.outline }}>{p.lastSync}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Sync Status Card */}
          <div style={{ ...elevatedCard, padding: "18px" }}>
            <div style={{ fontSize: "13px", fontWeight: 500, color: c.onSurfaceVariant, marginBottom: "14px", letterSpacing: "0.5px", textTransform: "uppercase", fontSize: "11px" }}>Sync Status</div>
            {[
              { label: "Cloud", status: "online", icon: ICONS.cloud },
              { label: "Local NAS", status: "syncing", icon: ICONS.storage },
              { label: "Gateway", status: "online", icon: ICONS.vpn },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: i < 2 ? `1px solid ${c.outlineVariant}20` : "none" }}>
                <div style={{ padding: "8px", borderRadius: "10px", backgroundColor: syncColors[s.status] + "20" }}>
                  <Icon path={s.icon} size={16} color={syncColors[s.status]} />
                </div>
                <span style={{ flex: 1, fontSize: "13px", color: c.onSurface, fontWeight: 500 }}>{s.label}</span>
                <span style={{ fontSize: "12px", color: syncColors[s.status], fontWeight: 500, textTransform: "capitalize" }}>{s.status}</span>
                {statusDot(s.status)}
              </div>
            ))}
          </div>

          {/* Team Activity */}
          <div style={{ ...elevatedCard, padding: "18px", flex: 1 }}>
            <div style={{ fontSize: "11px", fontWeight: 500, color: c.onSurfaceVariant, marginBottom: "14px", letterSpacing: "0.5px", textTransform: "uppercase" }}>Team Online</div>
            {TEAM_MEMBERS.filter(m => m.status !== "offline").map((m, i) => (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 0" }}>
                <div style={{ position: "relative" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: c.primaryContainer, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 600, color: c.onPrimaryContainer }}>
                    {m.avatar}
                  </div>
                  <div style={{ position: "absolute", bottom: 0, right: 0, width: "10px", height: "10px", borderRadius: "50%", backgroundColor: syncColors[m.status], border: `2px solid ${c.surfaceContainer}` }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: 500, color: c.onSurface }}>{m.name}</div>
                  <div style={{ fontSize: "11px", color: c.outline }}>{m.role}</div>
                </div>
                <div style={{ fontSize: "11px", color: c.primary, fontWeight: 500 }}>{m.projects}p</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {[
          { title: "Run Mode", icon: ICONS.cloud, desc: "Cloud SaaS", detail: "Fully managed, zero ops", color: c.primary },
          { title: "Deploy Mode", icon: ICONS.vpn, desc: "Local Gateway", detail: "VPN tunnel to cloud resources", color: "#6B5778" },
          { title: "Full Install", icon: ICONS.terminal, desc: "On-premise", detail: "Complete environment, wizard setup", color: "#535F70" },
        ].map((mode, i) => (
          <div key={i} style={{ ...elevatedCard, cursor: "pointer", borderLeft: `3px solid ${mode.color}` }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ padding: "10px", borderRadius: "12px", backgroundColor: mode.color + "20", flexShrink: 0 }}>
                <Icon path={mode.icon} size={20} color={mode.color} />
              </div>
              <div>
                <div style={{ fontSize: "12px", color: c.outline, marginBottom: "2px" }}>{mode.title}</div>
                <div style={{ fontSize: "15px", fontWeight: 500, color: c.onSurface }}>{mode.desc}</div>
                <div style={{ fontSize: "12px", color: c.onSurfaceVariant, marginTop: "4px" }}>{mode.detail}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProjects = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {["All", "Active", "Syncing", "Offline"].map((f, i) => (
          <button key={f} style={{ ...chip(i === 0) }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px" }}>
        {PROJECTS.map(p => (
          <div key={p.id} style={{ ...elevatedCard, cursor: "pointer" }}
            onClick={() => setSelectedProject(p)}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "14px", backgroundColor: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon path={ICONS.projects} size={22} color={p.color} />
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 500, color: c.onSurface }}>{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "2px" }}>
                    {statusDot(p.status)}
                    <span style={{ fontSize: "12px", color: c.outline, textTransform: "capitalize" }}>{p.status}</span>
                  </div>
                </div>
              </div>
              <span style={{ ...chip(true, p.color), padding: "3px 10px", fontSize: "11px" }}>{p.priority}</span>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontSize: "12px", color: c.onSurfaceVariant }}>Progress</span>
                <span style={{ fontSize: "12px", fontWeight: 500, color: c.onSurface }}>{p.progress}%</span>
              </div>
              {progressBar(p.progress, p.color)}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <Icon path={ICONS.team} size={14} color={c.outline} />
                  <span style={{ fontSize: "12px", color: c.outline }}>{p.team}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <Icon path={ICONS.storage} size={14} color={c.outline} />
                  <span style={{ fontSize: "12px", color: c.outline }}>{p.storage}</span>
                </div>
              </div>
              <span style={{ fontSize: "11px", color: c.outline }}>{p.lastSync}</span>
            </div>
          </div>
        ))}
        {/* New Project Card */}
        <div style={{ ...elevatedCard, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "180px", border: `2px dashed ${c.outlineVariant}`, backgroundColor: "transparent" }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = c.primaryContainer + "20"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: c.primaryContainer, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
            <Icon path={ICONS.add} size={24} color={c.primary} />
          </div>
          <div style={{ fontSize: "14px", fontWeight: 500, color: c.primary }}>New Project</div>
          <div style={{ fontSize: "12px", color: c.outline, marginTop: "4px" }}>Connect storage & team</div>
        </div>
      </div>
    </div>
  );

  const renderDocs = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
        {["All Docs", "Documents", "Configs", "Shared"].map((f, i) => (
          <button key={f} style={{ ...chip(activeTab === i) }} onClick={() => setActiveTab(i)}>{f}</button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
          <button style={{ ...chip(false) }}>Sort by Date</button>
        </div>
      </div>
      <div style={{ ...elevatedCard, padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ ...surfaceStyle(3) }}>
              {["Name", "Type", "Size", "Modified", "Location", "Shared"].map(h => (
                <th key={h} style={{ padding: "14px 20px", textAlign: "left", fontSize: "12px", fontWeight: 500, color: c.onSurfaceVariant, letterSpacing: "0.5px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DOCS.map((doc, i) => (
              <tr key={doc.id} style={{ borderTop: `1px solid ${c.outlineVariant}30`, cursor: "pointer", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = c.surfaceContainerHigh}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}>
                <td style={{ padding: "14px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Icon path={doc.type === "config" ? ICONS.config : ICONS.docs} size={18} color={doc.type === "config" ? "#6B5778" : c.primary} />
                    <span style={{ fontSize: "14px", fontWeight: 500, color: c.onSurface }}>{doc.name}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 20px" }}>
                  <span style={{ fontSize: "12px", padding: "3px 10px", borderRadius: "6px", backgroundColor: c.secondaryContainer, color: c.onSecondaryContainer }}>{doc.type}</span>
                </td>
                <td style={{ padding: "14px 20px", fontSize: "13px", color: c.onSurfaceVariant }}>{doc.size}</td>
                <td style={{ padding: "14px 20px", fontSize: "13px", color: c.onSurfaceVariant }}>{doc.modified}</td>
                <td style={{ padding: "14px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Icon path={doc.location.includes("Cloud") ? ICONS.cloud : ICONS.storage} size={14} color={c.outline} />
                    <span style={{ fontSize: "13px", color: c.onSurfaceVariant }}>{doc.location}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Icon path={ICONS.team} size={14} color={c.outline} />
                    <span style={{ fontSize: "13px", color: c.onSurfaceVariant }}>{doc.shared}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTeam = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {TEAM_MEMBERS.map(m => (
          <div key={m.id} style={{ ...elevatedCard, cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ position: "relative" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: `linear-gradient(135deg, ${c.primaryContainer}, ${c.secondaryContainer})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 600, color: c.onPrimaryContainer }}>
                  {m.avatar}
                </div>
                <div style={{ position: "absolute", bottom: 0, right: 0, width: "14px", height: "14px", borderRadius: "50%", backgroundColor: syncColors[m.status], border: `3px solid ${c.surfaceContainer}` }} />
              </div>
              <div>
                <div style={{ fontSize: "16px", fontWeight: 500, color: c.onSurface }}>{m.name}</div>
                <div style={{ fontSize: "13px", color: c.onSurfaceVariant }}>{m.role}</div>
                <div style={{ fontSize: "12px", color: syncColors[m.status], fontWeight: 500, textTransform: "capitalize", marginTop: "2px" }}>{m.status}</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px", borderRadius: "12px", ...surfaceStyle(3) }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "18px", fontWeight: 500, color: c.onSurface }}>{m.projects}</div>
                <div style={{ fontSize: "11px", color: c.outline }}>Projects</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "18px", fontWeight: 500, color: c.onSurface }}>42</div>
                <div style={{ fontSize: "11px", color: c.outline }}>Docs</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "18px", fontWeight: 500, color: c.onSurface }}>8</div>
                <div style={{ fontSize: "11px", color: c.outline }}>Commits</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStorage = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
        {STORAGE_NODES.map(node => (
          <div key={node.id} style={{ ...elevatedCard }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ padding: "12px", borderRadius: "14px", backgroundColor: c.primaryContainer + "60" }}>
                  <Icon path={node.type === "cloud" ? ICONS.cloud : node.type === "gateway" ? ICONS.vpn : ICONS.storage} size={22} color={c.primary} />
                </div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 500, color: c.onSurface }}>{node.name}</div>
                  <div style={{ fontSize: "12px", color: c.outline }}>{node.provider}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {statusDot(node.status)}
                <span style={{ fontSize: "12px", color: c.onSurfaceVariant, textTransform: "capitalize" }}>{node.status}</span>
              </div>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", color: c.onSurfaceVariant }}>Used Space</span>
                <span style={{ fontSize: "13px", fontWeight: 500, color: c.onSurface }}>{node.used}% of {node.total}</span>
              </div>
              {progressBar(node.used, node.used > 80 ? "#BA1A1A" : node.used > 60 ? "#E6A817" : c.primary)}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ flex: 1, padding: "10px", borderRadius: "10px", ...surfaceStyle(3), textAlign: "center" }}>
                <div style={{ fontSize: "16px", fontWeight: 500, color: c.onSurface }}>{node.latency}</div>
                <div style={{ fontSize: "11px", color: c.outline }}>Latency</div>
              </div>
              <div style={{ flex: 1, padding: "10px", borderRadius: "10px", ...surfaceStyle(3), textAlign: "center" }}>
                <div style={{ fontSize: "16px", fontWeight: 500, color: c.onSurface }}>{node.total}</div>
                <div style={{ fontSize: "11px", color: c.outline }}>Total</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderConfigs = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ ...elevatedCard }}>
        <div style={{ fontSize: "15px", fontWeight: 500, color: c.onSurface, marginBottom: "6px" }}>Personal Configuration Index</div>
        <div style={{ fontSize: "13px", color: c.onSurfaceVariant, marginBottom: "16px" }}>Your settings map stored securely in cloud, applied to all devices automatically.</div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={{ padding: "10px 20px", borderRadius: "20px", backgroundColor: c.primary, color: c.onPrimary, border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 500 }}>
            Sync All Configs
          </button>
          <button style={{ padding: "10px 20px", borderRadius: "20px", backgroundColor: "transparent", color: c.primary, border: `1px solid ${c.primary}`, cursor: "pointer", fontSize: "14px", fontWeight: 500 }}>
            Import Config
          </button>
        </div>
      </div>
      {CONFIGS.map(conf => (
        <div key={conf.id} style={{ ...elevatedCard, padding: "16px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ padding: "10px", borderRadius: "12px", backgroundColor: c.tertiaryContainer }}>
              <Icon path={ICONS.config} size={20} color={c.onTertiaryContainer} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "3px" }}>
                <span style={{ fontSize: "15px", fontWeight: 500, color: c.onSurface }}>{conf.name}</span>
                <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "6px", backgroundColor: c.secondaryContainer, color: c.onSecondaryContainer }}>{conf.app}</span>
              </div>
              <div style={{ fontSize: "12px", color: c.outline }}>{conf.devices} devices · Last applied {conf.lastApplied}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: conf.synced ? "#1B8C6E" : c.outline }}>
                <Icon path={conf.synced ? ICONS.check : ICONS.sync} size={16} color={conf.synced ? "#1B8C6E" : c.outline} />
                {conf.synced ? "Synced" : "Pending"}
              </div>
              <button style={{ padding: "8px 16px", borderRadius: "20px", backgroundColor: c.primaryContainer, color: c.onPrimaryContainer, border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 500 }}>
                Apply
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderDeploy = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {[
          { title: "Cloud SaaS", icon: ICONS.cloud, desc: "Run entirely in Nexus Cloud. No installation needed. Auto-scaled, globally distributed.", features: ["Zero config", "Auto updates", "99.9% uptime", "Global CDN"], color: c.primary, badge: "Recommended" },
          { title: "Gateway Mode", icon: ICONS.vpn, desc: "Deploy as a lightweight VPN/tunnel gateway on your local machine. Access all cloud resources privately.", features: ["1 binary install", "VPN tunnel", "Local+Cloud sync", "Air-gapped support"], color: "#6B5778", badge: "Hybrid" },
          { title: "Full Environment", icon: ICONS.terminal, desc: "Complete on-premise installation with setup wizard. Full control over data, configs, and resources.", features: ["Wizard setup", "Config crafting", "Personal index map", "All services"], color: "#535F70", badge: "Enterprise" },
        ].map((mode, i) => (
          <div key={i} style={{ ...elevatedCard, border: i === 0 ? `2px solid ${c.primary}` : `1px solid ${c.outlineVariant}30` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div style={{ padding: "12px", borderRadius: "14px", backgroundColor: mode.color + "20" }}>
                <Icon path={mode.icon} size={24} color={mode.color} />
              </div>
              <span style={{ fontSize: "11px", padding: "4px 12px", borderRadius: "20px", backgroundColor: mode.color + "20", color: mode.color, fontWeight: 500 }}>{mode.badge}</span>
            </div>
            <div style={{ fontSize: "18px", fontWeight: 500, color: c.onSurface, marginBottom: "8px" }}>{mode.title}</div>
            <div style={{ fontSize: "13px", color: c.onSurfaceVariant, marginBottom: "16px", lineHeight: "1.5" }}>{mode.desc}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
              {mode.features.map((f, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: c.onSurface }}>
                  <Icon path={ICONS.check} size={16} color={mode.color} />
                  {f}
                </div>
              ))}
            </div>
            <button style={{ width: "100%", padding: "12px", borderRadius: "12px", backgroundColor: i === 0 ? mode.color : mode.color + "20", color: i === 0 ? "#fff" : mode.color, border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 500 }}>
              {i === 0 ? "Get Started Free" : i === 1 ? "Download Gateway" : "Run Setup Wizard"}
            </button>
          </div>
        ))}
      </div>

      <div style={{ ...elevatedCard }}>
        <div style={{ fontSize: "16px", fontWeight: 500, color: c.onSurface, marginBottom: "16px" }}>Offline & Sync Capabilities</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {[
            { mode: "Offline", icon: ICONS.offline, desc: "Full functionality without internet. Local-first data storage. Sync when reconnected.", color: "#BA1A1A" },
            { mode: "Sync", icon: ICONS.sync, desc: "Intelligent conflict resolution. Delta sync for efficiency. End-to-end encrypted.", color: "#E6A817" },
            { mode: "Online", icon: ICONS.cloud, desc: "Real-time collaboration. Live updates. Cloud resources accessible instantly.", color: "#1B8C6E" },
          ].map((m, i) => (
            <div key={i} style={{ padding: "16px", borderRadius: "12px", ...surfaceStyle(3), borderLeft: `3px solid ${m.color}` }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
                <Icon path={m.icon} size={18} color={m.color} />
                <span style={{ fontSize: "14px", fontWeight: 500, color: m.color }}>{m.mode}</span>
              </div>
              <div style={{ fontSize: "13px", color: c.onSurfaceVariant, lineHeight: "1.5" }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ width: "220px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
        {["General", "Security", "Sync & Storage", "Appearance", "Notifications", "Integrations", "Account"].map((s, i) => (
          <button key={s} style={{ padding: "12px 16px", borderRadius: "12px", textAlign: "left", backgroundColor: i === 0 ? c.secondaryContainer : "transparent", color: i === 0 ? c.onSecondaryContainer : c.onSurfaceVariant, border: "none", cursor: "pointer", fontSize: "14px", fontWeight: i === 0 ? 500 : 400, transition: "background 0.15s" }}
            onMouseEnter={e => { if (i !== 0) e.currentTarget.style.backgroundColor = c.surfaceContainerHigh; }}
            onMouseLeave={e => { if (i !== 0) e.currentTarget.style.backgroundColor = "transparent"; }}>
            {s}
          </button>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
        {[
          { label: "Theme", desc: "Switch between light and dark mode", control: <div style={{ display: "flex", gap: "8px" }}>{["light", "dark"].map(t => <button key={t} style={{ ...chip(theme === t), textTransform: "capitalize" }} onClick={() => setTheme(t)}>{t}</button>)}</div> },
          { label: "Default Sync Mode", desc: "How data is synchronized across devices", control: <select style={{ padding: "8px 12px", borderRadius: "8px", backgroundColor: c.surfaceContainerHigh, color: c.onSurface, border: `1px solid ${c.outlineVariant}`, fontSize: "14px" }}><option>Real-time</option><option>On save</option><option>Manual</option></select> },
          { label: "Encryption", desc: "End-to-end encrypt all synced data", control: <div style={{ width: "44px", height: "24px", borderRadius: "12px", backgroundColor: c.primary, cursor: "pointer", position: "relative" }}><div style={{ position: "absolute", right: "3px", top: "3px", width: "18px", height: "18px", borderRadius: "50%", backgroundColor: "#fff" }} /></div> },
          { label: "Config Auto-Apply", desc: "Automatically apply configs when connecting to a device", control: <div style={{ width: "44px", height: "24px", borderRadius: "12px", backgroundColor: c.primary, cursor: "pointer", position: "relative" }}><div style={{ position: "absolute", right: "3px", top: "3px", width: "18px", height: "18px", borderRadius: "50%", backgroundColor: "#fff" }} /></div> },
        ].map((setting, i) => (
          <div key={i} style={{ ...elevatedCard, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 500, color: c.onSurface }}>{setting.label}</div>
              <div style={{ fontSize: "13px", color: c.onSurfaceVariant, marginTop: "2px" }}>{setting.desc}</div>
            </div>
            {setting.control}
          </div>
        ))}
      </div>
    </div>
  );

  const pages = { dashboard: renderDashboard, projects: renderProjects, docs: renderDocs, team: renderTeam, storage: renderStorage, config: renderConfigs, deploy: renderDeploy, settings: renderSettings };
  const pageTitles = { dashboard: "Overview", projects: "Projects", docs: "Documents", team: "Team", storage: "Storage", config: "Configurations", deploy: "Deploy", settings: "Settings" };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Google Sans', 'Roboto', sans-serif", backgroundColor: c.background, color: c.onBackground, overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Google+Sans:wght@300;400;500;700&family=Roboto:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${c.outlineVariant}; border-radius: 3px; }
        button { outline: none; }
      `}</style>

      {/* Navigation Rail */}
      <nav style={{ width: sidebarCollapsed ? "72px" : "240px", ...surfaceStyle(1), display: "flex", flexDirection: "column", padding: "12px 0", borderRight: `1px solid ${c.outlineVariant}30`, transition: "width 0.3s cubic-bezier(0.2,0,0,1)", overflow: "hidden", flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: "16px 16px 20px", display: "flex", alignItems: "center", gap: "12px", overflow: "hidden" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: `linear-gradient(135deg, ${c.primary}, #6B5778)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon path={ICONS.gateway} size={22} color="#fff" />
          </div>
          {!sidebarCollapsed && <div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: c.onSurface, lineHeight: 1 }}>Nexus</div>
            <div style={{ fontSize: "11px", color: c.outline, letterSpacing: "0.5px" }}>WORK OS</div>
          </div>}
        </div>

        {/* Nav Items */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2px", padding: "0 8px" }}>
          {navItems.map(item => {
            const active = activeNav === item.id;
            return (
              <button key={item.id} onClick={() => setActiveNav(item.id)}
                style={{ display: "flex", alignItems: "center", gap: "16px", padding: "12px 12px", borderRadius: "12px", cursor: "pointer", border: "none", backgroundColor: active ? c.secondaryContainer : "transparent", color: active ? c.onSecondaryContainer : c.onSurfaceVariant, transition: "all 0.15s", width: "100%", overflow: "hidden", whiteSpace: "nowrap" }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = c.surfaceContainerHigh; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = "transparent"; }}>
                <Icon path={item.icon} size={22} color={active ? c.onSecondaryContainer : c.onSurfaceVariant} style={{ flexShrink: 0 }} />
                {!sidebarCollapsed && <span style={{ fontSize: "14px", fontWeight: active ? 500 : 400 }}>{item.label}</span>}
              </button>
            );
          })}
        </div>

        {/* Bottom: sync status + collapse */}
        <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: "12px", borderTop: `1px solid ${c.outlineVariant}20`, marginTop: "8px", paddingTop: "16px" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: syncColors[syncStatus], flexShrink: 0, animation: syncStatus === "syncing" ? "pulse 1s infinite" : "none" }} />
          {!sidebarCollapsed && <span style={{ fontSize: "12px", color: c.onSurfaceVariant, textTransform: "capitalize", flex: 1 }}>{syncStatus}</span>}
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{ padding: "6px", borderRadius: "8px", border: "none", backgroundColor: "transparent", cursor: "pointer", color: c.outline, flexShrink: 0, transform: sidebarCollapsed ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>
            <Icon path={ICONS.chevron} size={16} color={c.outline} />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top App Bar */}
        <header style={{ ...surfaceStyle(1), padding: "0 24px", height: "64px", display: "flex", alignItems: "center", gap: "16px", borderBottom: `1px solid ${c.outlineVariant}20`, flexShrink: 0 }}>
          <h1 style={{ fontSize: "22px", fontWeight: 400, color: c.onSurface, flex: "none" }}>{pageTitles[activeNav]}</h1>

          {/* Search */}
          <div style={{ flex: 1, maxWidth: "480px", marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px", padding: "8px 16px", borderRadius: "28px", backgroundColor: c.surfaceContainerHigh, cursor: "text" }}>
            <Icon path={ICONS.search} size={18} color={c.outline} />
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search projects, docs, configs..."
              style={{ flex: 1, border: "none", backgroundColor: "transparent", fontSize: "14px", color: c.onSurface, outline: "none" }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
            {/* Sync indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 14px", borderRadius: "20px", backgroundColor: syncColors[syncStatus] + "20" }}>
              <Icon path={syncIcons[syncStatus]} size={15} color={syncColors[syncStatus]} />
              <span style={{ fontSize: "12px", color: syncColors[syncStatus], fontWeight: 500, textTransform: "capitalize" }}>{syncStatus}</span>
            </div>

            {/* Notifications */}
            <button onClick={() => setNotifOpen(!notifOpen)} style={{ position: "relative", width: "40px", height: "40px", borderRadius: "50%", border: "none", backgroundColor: notifOpen ? c.secondaryContainer : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon path={ICONS.notification} size={22} color={c.onSurfaceVariant} />
              <div style={{ position: "absolute", top: "8px", right: "8px", width: "8px", height: "8px", borderRadius: "50%", backgroundColor: c.error, border: `2px solid ${c.surface}` }} />
            </button>

            {/* Theme toggle */}
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "none", backgroundColor: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: c.onSurfaceVariant }}>
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {/* Avatar */}
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: `linear-gradient(135deg, ${c.primary}, #6B5778)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 600, color: "#fff", cursor: "pointer" }}>
              YO
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, overflow: "auto", padding: "24px" }}>
          {(pages[activeNav] || renderDashboard)()}
        </main>
      </div>

      {/* Project Detail Sheet */}
      {selectedProject && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: c.scrim, zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "flex-end" }}
          onClick={() => setSelectedProject(null)}>
          <div style={{ width: "420px", height: "100%", ...surfaceStyle(2), padding: "24px", overflowY: "auto", boxShadow: `-4px 0 32px ${c.shadow}` }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: 500, color: c.onSurface }}>Project Details</h2>
              <button onClick={() => setSelectedProject(null)} style={{ width: "36px", height: "36px", borderRadius: "50%", border: "none", backgroundColor: c.surfaceContainerHigh, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon path={ICONS.close} size={18} color={c.onSurfaceVariant} />
              </button>
            </div>

            <div style={{ padding: "20px", borderRadius: "16px", backgroundColor: selectedProject.color + "15", marginBottom: "20px", border: `1px solid ${selectedProject.color}30` }}>
              <div style={{ fontSize: "20px", fontWeight: 500, color: c.onSurface, marginBottom: "6px" }}>{selectedProject.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {statusDot(selectedProject.status)}
                <span style={{ fontSize: "13px", color: c.onSurfaceVariant, textTransform: "capitalize" }}>{selectedProject.status}</span>
              </div>
            </div>

            {[
              { label: "Progress", value: `${selectedProject.progress}%` },
              { label: "Team Size", value: `${selectedProject.team} members` },
              { label: "Storage", value: selectedProject.storage },
              { label: "Priority", value: selectedProject.priority },
              { label: "Last Sync", value: selectedProject.lastSync },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: `1px solid ${c.outlineVariant}30` }}>
                <span style={{ fontSize: "14px", color: c.onSurfaceVariant }}>{item.label}</span>
                <span style={{ fontSize: "14px", fontWeight: 500, color: c.onSurface, textTransform: "capitalize" }}>{item.value}</span>
              </div>
            ))}

            <div style={{ marginTop: "20px" }}>
              <div style={{ fontSize: "13px", color: c.onSurfaceVariant, marginBottom: "8px" }}>Overall Progress</div>
              {progressBar(selectedProject.progress, selectedProject.color)}
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "24px" }}>
              <button style={{ flex: 1, padding: "12px", borderRadius: "12px", backgroundColor: c.primary, color: c.onPrimary, border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 500 }}>Open Project</button>
              <button style={{ padding: "12px 20px", borderRadius: "12px", backgroundColor: c.secondaryContainer, color: c.onSecondaryContainer, border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 500 }}>Sync Now</button>
            </div>
          </div>
        </div>
      )}

      {/* FAB */}
      <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 500 }}>
        {fabOpen && (
          <div style={{ position: "absolute", bottom: "64px", right: 0, display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
            {[
              { label: "New Project", icon: ICONS.projects },
              { label: "Upload Doc", icon: ICONS.docs },
              { label: "Add Storage", icon: ICONS.storage },
              { label: "Invite Member", icon: ICONS.team },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ padding: "6px 14px", borderRadius: "8px", ...surfaceStyle(4), fontSize: "13px", fontWeight: 500, color: c.onSurface, whiteSpace: "nowrap", boxShadow: `0 2px 8px ${c.shadow}` }}>
                  {item.label}
                </div>
                <div style={{ width: "40px", height: "40px", borderRadius: "14px", backgroundColor: c.secondaryContainer, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: `0 2px 8px ${c.shadow}` }}>
                  <Icon path={item.icon} size={18} color={c.onSecondaryContainer} />
                </div>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => setFabOpen(!fabOpen)}
          style={{ width: "56px", height: "56px", borderRadius: "16px", backgroundColor: c.primaryContainer, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 16px ${c.shadow}`, transform: fabOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.3s cubic-bezier(0.2,0,0,1)" }}>
          <Icon path={ICONS.add} size={24} color={c.primary} />
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
