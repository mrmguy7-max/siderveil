// Experimental exact sequence prototype, no deployment.
export const map={
  "id": "ascendant-null-pilot",
  "title": "The Meridian Siege",
  "player": "teal",
  "factions": [
    "teal",
    "copper"
  ],
  "nodes": [
    {
      "id": "home",
      "type": "core",
      "x": 0,
      "y": 0,
      "owner": "teal",
      "units": 30
    },
    {
      "id": "upper-forge",
      "type": "forge",
      "x": 100,
      "y": 0,
      "owner": "teal",
      "units": 10
    },
    {
      "id": "upper-signal",
      "type": "relay",
      "x": 200,
      "y": 0,
      "owner": null,
      "units": 16
    },
    {
      "id": "gate",
      "type": "bastion",
      "x": 300,
      "y": 0,
      "owner": null,
      "units": 21
    },
    {
      "id": "veiled-cache",
      "type": "vault",
      "x": 400,
      "y": 0,
      "owner": null,
      "units": 28
    },
    {
      "id": "separation",
      "type": "forge",
      "x": 500,
      "y": 0,
      "owner": "copper",
      "units": 14
    },
    {
      "id": "western-anchor",
      "type": "bastion",
      "x": 600,
      "y": 0,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "rival-bridge",
      "type": "relay",
      "x": 700,
      "y": 0,
      "owner": "copper",
      "units": 11
    },
    {
      "id": "rival-forge",
      "type": "forge",
      "x": 800,
      "y": 0,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "rival-store",
      "type": "vault",
      "x": 900,
      "y": 0,
      "owner": "copper",
      "units": 11
    },
    {
      "id": "rival-home",
      "type": "core",
      "x": 1000,
      "y": 0,
      "owner": "copper",
      "units": 31
    },
    {
      "id": "rear-root",
      "type": "core",
      "x": 0,
      "y": 1000,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "rear-guard",
      "type": "bastion",
      "x": 100,
      "y": 1000,
      "owner": "copper",
      "units": 10
    },
    {
      "id": "recover",
      "type": "relay",
      "x": 200,
      "y": 1000,
      "owner": "teal",
      "units": 8
    },
    {
      "id": "lower-root",
      "type": "core",
      "x": 300,
      "y": 1000,
      "owner": "teal",
      "units": 12
    },
    {
      "id": "lower-light",
      "type": "relay",
      "x": 400,
      "y": 1000,
      "owner": "teal",
      "units": 8
    },
    {
      "id": "diversion",
      "type": "forge",
      "x": 500,
      "y": 1000,
      "owner": null,
      "units": 19
    },
    {
      "id": "quiet-cache",
      "type": "vault",
      "x": 600,
      "y": 1000,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "eastern-anchor",
      "type": "bastion",
      "x": 700,
      "y": 1000,
      "owner": "copper",
      "units": 9
    },
    {
      "id": "needle",
      "type": "relay",
      "x": 800,
      "y": 1000,
      "owner": "copper",
      "units": 8
    },
    {
      "id": "rival-keep",
      "type": "bastion",
      "x": 900,
      "y": 1000,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "rival-east",
      "type": "core",
      "x": 1000,
      "y": 1000,
      "owner": "copper",
      "units": 10
    }
  ],
  "edges": [
    {
      "id": "home-upper-forge",
      "from": "home",
      "to": "upper-forge",
      "ticks": 77
    },
    {
      "id": "upper-forge-upper-signal",
      "from": "upper-forge",
      "to": "upper-signal",
      "ticks": 86
    },
    {
      "id": "gate-upper-signal",
      "from": "upper-signal",
      "to": "gate",
      "ticks": 95
    },
    {
      "id": "separation-veiled-cache",
      "from": "veiled-cache",
      "to": "separation",
      "ticks": 84
    },
    {
      "id": "separation-western-anchor",
      "from": "separation",
      "to": "western-anchor",
      "ticks": 93,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 0,
        "fastTicks": 45
      }
    },
    {
      "id": "rival-bridge-western-anchor",
      "from": "western-anchor",
      "to": "rival-bridge",
      "ticks": 102
    },
    {
      "id": "rival-bridge-rival-forge",
      "from": "rival-bridge",
      "to": "rival-forge",
      "ticks": 82
    },
    {
      "id": "rival-forge-rival-store",
      "from": "rival-forge",
      "to": "rival-store",
      "ticks": 91
    },
    {
      "id": "rival-home-rival-store",
      "from": "rival-store",
      "to": "rival-home",
      "ticks": 100
    },
    {
      "id": "rear-guard-rear-root",
      "from": "rear-root",
      "to": "rear-guard",
      "ticks": 88
    },
    {
      "id": "rear-guard-recover",
      "from": "rear-guard",
      "to": "recover",
      "ticks": 97
    },
    {
      "id": "lower-root-recover",
      "from": "recover",
      "to": "lower-root",
      "ticks": 77
    },
    {
      "id": "lower-light-lower-root",
      "from": "lower-root",
      "to": "lower-light",
      "ticks": 86
    },
    {
      "id": "diversion-lower-light",
      "from": "lower-light",
      "to": "diversion",
      "ticks": 95
    },
    {
      "id": "diversion-quiet-cache",
      "from": "diversion",
      "to": "quiet-cache",
      "ticks": 104,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 120,
        "fastTicks": 45
      }
    },
    {
      "id": "eastern-anchor-quiet-cache",
      "from": "quiet-cache",
      "to": "eastern-anchor",
      "ticks": 84
    },
    {
      "id": "eastern-anchor-needle",
      "from": "eastern-anchor",
      "to": "needle",
      "ticks": 93
    },
    {
      "id": "needle-rival-keep",
      "from": "needle",
      "to": "rival-keep",
      "ticks": 102
    },
    {
      "id": "rival-east-rival-keep",
      "from": "rival-keep",
      "to": "rival-east",
      "ticks": 82
    },
    {
      "id": "rear-guard-upper-forge",
      "from": "upper-forge",
      "to": "rear-guard",
      "ticks": 84
    },
    {
      "id": "recover-upper-signal",
      "from": "upper-signal",
      "to": "recover",
      "ticks": 88
    },
    {
      "id": "lower-light-veiled-cache",
      "from": "veiled-cache",
      "to": "lower-light",
      "ticks": 87
    },
    {
      "id": "diversion-separation",
      "from": "separation",
      "to": "diversion",
      "ticks": 94
    },
    {
      "id": "eastern-anchor-rival-bridge",
      "from": "rival-bridge",
      "to": "eastern-anchor",
      "ticks": 90
    },
    {
      "id": "rival-keep-rival-store",
      "from": "rival-store",
      "to": "rival-keep",
      "ticks": 82
    },
    {
      "id": "rival-east-rival-home",
      "from": "rival-home",
      "to": "rival-east",
      "ticks": 84
    }
  ],
  "objective": {
    "kind": "sequence",
    "stages": [
      {
        "kind": "circuit",
        "nodes": [
          "upper-signal",
          "needle"
        ],
        "scoreGoal": 150,
        "periodTicks": 20
      },
      {
        "kind": "commit",
        "sites": [
          "veiled-cache",
          "rival-store"
        ],
        "scoreGoal": 108,
        "minGarrison": 15,
        "siteGoals": {
          "veiled-cache": 52,
          "rival-store": 56
        }
      }
    ]
  }
};
export const layout={
  "portrait": {
    "home": [
      0,
      0
    ],
    "upper-forge": [
      200,
      0
    ],
    "upper-signal": [
      400,
      0
    ],
    "gate": [
      600,
      0
    ],
    "veiled-cache": [
      800,
      0
    ],
    "separation": [
      1000,
      0
    ],
    "western-anchor": [
      1000,
      1000
    ],
    "rival-bridge": [
      750,
      1000
    ],
    "rival-forge": [
      500,
      1000
    ],
    "rival-store": [
      250,
      1000
    ],
    "rival-home": [
      0,
      1000
    ],
    "rear-root": [
      0,
      333
    ],
    "rear-guard": [
      170,
      333
    ],
    "recover": [
      340,
      333
    ],
    "lower-root": [
      510,
      333
    ],
    "lower-light": [
      680,
      333
    ],
    "diversion": [
      850,
      333
    ],
    "quiet-cache": [
      780,
      667
    ],
    "eastern-anchor": [
      585,
      667
    ],
    "needle": [
      390,
      667
    ],
    "rival-keep": [
      195,
      667
    ],
    "rival-east": [
      0,
      667
    ]
  },
  "landscape": {
    "home": [
      0,
      0
    ],
    "upper-forge": [
      100,
      0
    ],
    "upper-signal": [
      200,
      0
    ],
    "gate": [
      300,
      0
    ],
    "veiled-cache": [
      400,
      0
    ],
    "separation": [
      500,
      0
    ],
    "western-anchor": [
      600,
      0
    ],
    "rival-bridge": [
      700,
      0
    ],
    "rival-forge": [
      800,
      0
    ],
    "rival-store": [
      900,
      0
    ],
    "rival-home": [
      1000,
      0
    ],
    "rear-root": [
      0,
      1000
    ],
    "rear-guard": [
      100,
      1000
    ],
    "recover": [
      200,
      1000
    ],
    "lower-root": [
      300,
      1000
    ],
    "lower-light": [
      400,
      1000
    ],
    "diversion": [
      500,
      1000
    ],
    "quiet-cache": [
      600,
      1000
    ],
    "eastern-anchor": [
      700,
      1000
    ],
    "needle": [
      800,
      1000
    ],
    "rival-keep": [
      900,
      1000
    ],
    "rival-east": [
      1000,
      1000
    ]
  }
};
export const organicLayout={
  "landscape": {
    "home": [
      0,
      180
    ],
    "upper-forge": [
      100,
      65
    ],
    "upper-signal": [
      200,
      0
    ],
    "gate": [
      300,
      110
    ],
    "veiled-cache": [
      400,
      205
    ],
    "separation": [
      500,
      130
    ],
    "western-anchor": [
      600,
      25
    ],
    "rival-bridge": [
      700,
      95
    ],
    "rival-forge": [
      800,
      190
    ],
    "rival-store": [
      900,
      50
    ],
    "rival-home": [
      1000,
      125
    ],
    "rear-root": [
      0,
      815
    ],
    "rear-guard": [
      100,
      935
    ],
    "recover": [
      200,
      1000
    ],
    "lower-root": [
      300,
      890
    ],
    "lower-light": [
      400,
      785
    ],
    "diversion": [
      500,
      875
    ],
    "quiet-cache": [
      600,
      985
    ],
    "eastern-anchor": [
      700,
      905
    ],
    "needle": [
      800,
      795
    ],
    "rival-keep": [
      900,
      950
    ],
    "rival-east": [
      1000,
      860
    ]
  },
  "portrait": {
    "home": [
      0,
      20
    ],
    "upper-forge": [
      200,
      25
    ],
    "upper-signal": [
      400,
      35
    ],
    "gate": [
      600,
      15
    ],
    "veiled-cache": [
      800,
      40
    ],
    "separation": [
      1000,
      25
    ],
    "western-anchor": [
      1000,
      985
    ],
    "rival-bridge": [
      750,
      970
    ],
    "rival-forge": [
      500,
      970
    ],
    "rival-store": [
      250,
      980
    ],
    "rival-home": [
      0,
      975
    ],
    "rear-root": [
      0,
      353
    ],
    "rear-guard": [
      170,
      308
    ],
    "recover": [
      340,
      368
    ],
    "lower-root": [
      510,
      318
    ],
    "lower-light": [
      680,
      373
    ],
    "diversion": [
      850,
      308
    ],
    "quiet-cache": [
      780,
      682
    ],
    "eastern-anchor": [
      585,
      637
    ],
    "needle": [
      390,
      697
    ],
    "rival-keep": [
      195,
      647
    ],
    "rival-east": [
      0,
      692
    ]
  }
};
export const metadata={
  "rivalDoctrines": {
    "copper": "fortification"
  },
  "note": "Opposite Circuit goals with enemy forward Forge and occupied Bastion. After scoring, pay at Veiled Cache and far upper Rival Store, not adjacent Quiet Cache. Rival rear Core still threatens your supply, and the missing upper direct route forces alternative approach."
};
export const labels={
  "home": "Home",
  "upper-forge": "Upper Forge",
  "upper-signal": "Upper Signal",
  "gate": "Gate",
  "veiled-cache": "Veiled Cache",
  "separation": "Separation",
  "western-anchor": "Western Anchor",
  "rival-bridge": "Rival Bridge",
  "rival-forge": "Rival Forge",
  "rival-store": "Rival Store",
  "rival-home": "Rival Home",
  "rear-root": "Rear Root",
  "rear-guard": "Rear Guard",
  "recover": "Recover",
  "lower-root": "Lower Root",
  "lower-light": "Lower Light",
  "diversion": "Diversion",
  "quiet-cache": "Quiet Cache",
  "eastern-anchor": "Eastern Anchor",
  "needle": "Needle",
  "rival-keep": "Rival Keep",
  "rival-east": "Rival East"
};
export const config={
  "seed": 1,
  "doctrines": {
    "teal": "basic",
    "copper": "fortification"
  },
  "ai": {
    "copper": {
      "policy": "expansion"
    }
  }
};
