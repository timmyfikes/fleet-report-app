import React from "react";
import { card, input } from "../config";

export function HeaderCard({ isMobile, activeFleet, fleetTabs, setActiveFleet, setShowHelp, wsEnergyLogo, onOpenPumpdown, onOpenPumpdownSchedule, onOpenTorqueTestSchedule, onOpenMechanicSchedule, onOpenFleetAudit, onOpenCalculators }) {
  return (
    <div style={{ ...card, marginBottom: 16, position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {onOpenPumpdown ? (
            <button
              type="button"
              onClick={onOpenPumpdown}
              style={{
                ...input,
                width: "auto",
                padding: "8px 12px",
                background: "#111827",
                border: "none",
                color: "#ffffff",
                WebkitTextFillColor: "#ffffff",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Pumpdown Tickets
            </button>
          ) : null}
          {onOpenPumpdownSchedule ? (
            <button
              type="button"
              onClick={onOpenPumpdownSchedule}
              style={{
                ...input,
                width: "auto",
                padding: "8px 12px",
                background: "#ecfeff",
                border: "1px solid #67e8f9",
                color: "#0e7490",
                WebkitTextFillColor: "#0e7490",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Pumpdown Schedule
            </button>
          ) : null}
          {[
            { title: "Torque & Test Schedule", onOpen: onOpenTorqueTestSchedule },
            { title: "Mechanic Schedule", onOpen: onOpenMechanicSchedule },
          ].filter(({ onOpen }) => onOpen).map(({ title, onOpen }) => (
            <button
              key={title}
              type="button"
              onClick={onOpen}
              style={{
                ...input,
                width: "auto",
                padding: "8px 12px",
                background: "#fef9c3",
                border: "1px solid #facc15",
                color: "#854d0e",
                WebkitTextFillColor: "#854d0e",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              {title}
            </button>
          ))}
          {onOpenFleetAudit ? (
            <button
              type="button"
              onClick={onOpenFleetAudit}
              style={{
                ...input,
                width: "auto",
                padding: "8px 12px",
                background: "#f0fdfa",
                border: "1px solid #5eead4",
                color: "#0f766e",
                WebkitTextFillColor: "#0f766e",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Fleet Audit
            </button>
          ) : null}
          {onOpenCalculators ? (
            <button
              type="button"
              onClick={onOpenCalculators}
              style={{
                ...input,
                width: "auto",
                padding: "8px 12px",
                background: "#f5f3ff",
                border: "1px solid #c4b5fd",
                color: "#6d28d9",
                WebkitTextFillColor: "#6d28d9",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Stroke Rate Calculator
            </button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setShowHelp(true)}
          style={{
            ...input,
            width: "auto",
            padding: "8px 12px",
            background: "#eff6ff",
            border: "1px solid #93c5fd",
            color: "#1d4ed8",
            WebkitTextFillColor: "#1d4ed8",
            fontWeight: 700,
            fontSize: 13,
            cursor: "pointer",
            marginLeft: "auto",
            display: "block",
          }}
        >
          Help
        </button>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14, justifyContent: "center" }}>
        {fleetTabs.map((fleet) => (
          <button
            key={fleet}
            onClick={() => setActiveFleet(fleet)}
            style={{
              ...input,
              width: "auto",
              padding: "10px 14px",
              cursor: "pointer",
              border: activeFleet === fleet ? "2px solid #2563eb" : "1px solid #cbd5e1",
              background: activeFleet === fleet ? "#dbeafe" : "#ffffff",
              color: "#111827",
              fontWeight: 700,
            }}
          >
            Fleet {fleet}
          </button>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <img
          src={wsEnergyLogo}
          alt="WS Energy Services logo"
          style={{
            width: isMobile ? 130 : 190,
            height: "auto",
            display: "block",
            margin: "0 auto 10px",
            objectFit: "contain",
          }}
        />
        <h1 style={{ margin: 0, fontSize: isMobile ? 22 : 30, lineHeight: 1.2, color: "#111827", WebkitTextFillColor: "#111827" }}>
          🔧 END-OF-SHIFT INVENTORY & PM REPORT
        </h1>
      </div>
      <p style={{ color: "#475569", margin: "10px auto 0", maxWidth: 840, lineHeight: 1.5, textAlign: "center" }}>
        Only fill in the sections that apply. Please ensure all equipment on location is added. Fill it out once, then use Load Last Report and only change what changed.
      </p>
    </div>
  );
}
