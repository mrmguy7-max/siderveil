// Exact regional Siege. Existing approved rules only.
export const map={
  "id": "siege-lost-archive",
  "title": "The Lost Archive",
  "player": "teal",
  "factions": [
    "teal",
    "copper"
  ],
  "nodes": [
    {
      "id": "home",
      "type": "core",
      "x": 20,
      "y": 95,
      "owner": "teal",
      "units": 29
    },
    {
      "id": "forge",
      "type": "forge",
      "x": 190,
      "y": 95,
      "owner": "teal",
      "units": 15
    },
    {
      "id": "lower-root",
      "type": "core",
      "x": 20,
      "y": 500,
      "owner": "teal",
      "units": 11
    },
    {
      "id": "store",
      "type": "vault",
      "x": 190,
      "y": 500,
      "owner": "teal",
      "units": 17
    },
    {
      "id": "west-watch",
      "type": "core",
      "x": 25,
      "y": 900,
      "owner": "teal",
      "units": 20
    },
    {
      "id": "high-pass",
      "type": "relay",
      "x": 355,
      "y": 80,
      "owner": null,
      "units": 24
    },
    {
      "id": "archive-index",
      "type": "vault",
      "x": 360,
      "y": 285,
      "owner": null,
      "units": 8
    },
    {
      "id": "cut-bridge",
      "type": "relay",
      "x": 350,
      "y": 540,
      "owner": "copper",
      "units": 15
    },
    {
      "id": "page-signal",
      "type": "relay",
      "x": 520,
      "y": 90,
      "owner": "teal",
      "units": 20
    },
    {
      "id": "index-signal",
      "type": "relay",
      "x": 520,
      "y": 540,
      "owner": "teal",
      "units": 20
    },
    {
      "id": "rival-guard",
      "type": "bastion",
      "x": 750,
      "y": 80,
      "owner": null,
      "units": 12
    },
    {
      "id": "occupation-core",
      "type": "core",
      "x": 970,
      "y": 85,
      "owner": "copper",
      "units": 31
    },
    {
      "id": "center-forge",
      "type": "forge",
      "x": 735,
      "y": 500,
      "owner": "copper",
      "units": 13
    },
    {
      "id": "center-wall",
      "type": "bastion",
      "x": 970,
      "y": 500,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "reserve-relay",
      "type": "relay",
      "x": 280,
      "y": 930,
      "owner": "copper",
      "units": 8
    },
    {
      "id": "reserve-forge",
      "type": "forge",
      "x": 510,
      "y": 925,
      "owner": "copper",
      "units": 16
    },
    {
      "id": "reserve-vault",
      "type": "vault",
      "x": 750,
      "y": 925,
      "owner": "copper",
      "units": 18
    },
    {
      "id": "reserve-core",
      "type": "core",
      "x": 970,
      "y": 930,
      "owner": "copper",
      "units": 28
    }
  ],
  "edges": [
    {
      "id": "forge-home",
      "from": "home",
      "to": "forge",
      "ticks": 68
    },
    {
      "id": "lower-root-store",
      "from": "lower-root",
      "to": "store",
      "ticks": 66
    },
    {
      "id": "home-lower-root",
      "from": "home",
      "to": "lower-root",
      "ticks": 87
    },
    {
      "id": "forge-high-pass",
      "from": "forge",
      "to": "high-pass",
      "ticks": 91
    },
    {
      "id": "high-pass-page-signal",
      "from": "high-pass",
      "to": "page-signal",
      "ticks": 78
    },
    {
      "id": "archive-index-store",
      "from": "store",
      "to": "archive-index",
      "ticks": 86
    },
    {
      "id": "archive-index-page-signal",
      "from": "archive-index",
      "to": "page-signal",
      "ticks": 94,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 0,
        "fastTicks": 45
      }
    },
    {
      "id": "cut-bridge-store",
      "from": "store",
      "to": "cut-bridge",
      "ticks": 87
    },
    {
      "id": "cut-bridge-index-signal",
      "from": "cut-bridge",
      "to": "index-signal",
      "ticks": 77
    },
    {
      "id": "archive-index-cut-bridge",
      "from": "archive-index",
      "to": "cut-bridge",
      "ticks": 88
    },
    {
      "id": "page-signal-rival-guard",
      "from": "page-signal",
      "to": "rival-guard",
      "ticks": 83
    },
    {
      "id": "occupation-core-rival-guard",
      "from": "rival-guard",
      "to": "occupation-core",
      "ticks": 70
    },
    {
      "id": "center-forge-rival-guard",
      "from": "rival-guard",
      "to": "center-forge",
      "ticks": 88
    },
    {
      "id": "center-forge-index-signal",
      "from": "index-signal",
      "to": "center-forge",
      "ticks": 82
    },
    {
      "id": "center-forge-center-wall",
      "from": "center-forge",
      "to": "center-wall",
      "ticks": 70
    },
    {
      "id": "center-wall-occupation-core",
      "from": "occupation-core",
      "to": "center-wall",
      "ticks": 86
    },
    {
      "id": "center-forge-reserve-vault",
      "from": "center-forge",
      "to": "reserve-vault",
      "ticks": 91
    },
    {
      "id": "reserve-forge-reserve-relay",
      "from": "reserve-relay",
      "to": "reserve-forge",
      "ticks": 85
    },
    {
      "id": "reserve-forge-reserve-vault",
      "from": "reserve-forge",
      "to": "reserve-vault",
      "ticks": 83
    },
    {
      "id": "reserve-core-reserve-vault",
      "from": "reserve-vault",
      "to": "reserve-core",
      "ticks": 72
    },
    {
      "id": "store-west-watch",
      "from": "west-watch",
      "to": "store",
      "ticks": 79
    },
    {
      "id": "reserve-relay-west-watch",
      "from": "west-watch",
      "to": "reserve-relay",
      "ticks": 102
    }
  ],
  "objective": {
    "kind": "relief",
    "sites": [
      "page-signal",
      "index-signal"
    ],
    "roots": {
      "teal": [
        "occupation-core",
        "reserve-core"
      ],
      "copper": [
        "home",
        "lower-root",
        "west-watch"
      ]
    }
  },
  "gateEdges": [
    "reserve-relay-west-watch",
    "center-forge-reserve-vault"
  ],
  "gateMode": "earned"
};
export const layout={
  "portrait": {
    "home": [
      0,
      0
    ],
    "forge": [
      190,
      200
    ],
    "lower-root": [
      480,
      0
    ],
    "store": [
      480,
      230
    ],
    "west-watch": [
      1000,
      0
    ],
    "high-pass": [
      0,
      390
    ],
    "archive-index": [
      270,
      340
    ],
    "cut-bridge": [
      570,
      440
    ],
    "page-signal": [
      180,
      585
    ],
    "index-signal": [
      490,
      650
    ],
    "rival-guard": [
      0,
      790
    ],
    "occupation-core": [
      180,
      1000
    ],
    "center-forge": [
      490,
      850
    ],
    "center-wall": [
      490,
      1000
    ],
    "reserve-relay": [
      1000,
      260
    ],
    "reserve-forge": [
      1000,
      510
    ],
    "reserve-vault": [
      1000,
      760
    ],
    "reserve-core": [
      1000,
      1000
    ]
  },
  "landscape": {
    "home": [
      20,
      95
    ],
    "forge": [
      190,
      95
    ],
    "lower-root": [
      20,
      500
    ],
    "store": [
      190,
      500
    ],
    "west-watch": [
      25,
      900
    ],
    "high-pass": [
      355,
      80
    ],
    "archive-index": [
      360,
      285
    ],
    "cut-bridge": [
      350,
      540
    ],
    "page-signal": [
      520,
      90
    ],
    "index-signal": [
      520,
      540
    ],
    "rival-guard": [
      750,
      80
    ],
    "occupation-core": [
      970,
      85
    ],
    "center-forge": [
      735,
      500
    ],
    "center-wall": [
      970,
      500
    ],
    "reserve-relay": [
      280,
      930
    ],
    "reserve-forge": [
      510,
      925
    ],
    "reserve-vault": [
      750,
      925
    ],
    "reserve-core": [
      970,
      930
    ]
  }
};
export const config={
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
export const labels={
  "home": "Home",
  "forge": "Forge",
  "lower-root": "Lower Root",
  "store": "Store",
  "west-watch": "West Watch Core",
  "high-pass": "High Pass",
  "archive-index": "Archive Index",
  "cut-bridge": "Cut Bridge",
  "page-signal": "Page Signal",
  "index-signal": "Index Signal",
  "rival-guard": "Rival Guard",
  "occupation-core": "Occupation Core",
  "center-forge": "Center Forge",
  "center-wall": "Center Wall",
  "reserve-relay": "Reserve Relay",
  "reserve-forge": "Reserve Forge",
  "reserve-vault": "Reserve Vault",
  "reserve-core": "Reserve Core"
};
export const record={
  "id": "siege-lost-archive",
  "title": "The Lost Archive",
  "sector": "empyrean-archive",
  "rankedSeed": 21000,
  "rulesPin": "4af338cf68a13c092dbd1d8ee36a37812296c0a6",
  "objective": "Recover the isolated Relays or fight after rival relief. Both shared crossings open after one faction truly supplies both marks. Capture both opposing original roots or conquer; three of your own initial Core sites are enemy objectives.",
  "mastery": "First supplied relief yourself and real opposing root win.",
  "note": "Upper trapped Page has independent High Pass or lower Archive Index path. Lower Index must recover hostile Cut Bridge or enemy Forge route. Rear enclave lateral; one crossing opens beside supplied West Watch Bastion (not directly the Store), so both sides must actually fight through defended outer watch before threatening Home supply. A second rival-side gate remains near Center Forge. Disclosed smaller rear70 still supplied production, no spawn. Player has three disclosed original Core roots; the exposed west-watch is a real root and opposing target, and isolated Relay garrisons start20. Some visible outer positions begin neutral rather than occupied: opening contest supports genuine relief before rear invasion. One initially neutral outer rival guard creates an actual contest; both lower Archive Index and upper High Pass supplied paths proved, including Standard at fixed seed. All three idle losses."
};
export const metadata={
  "sector": "empyrean-archive",
  "rear": [
    "reserve-relay",
    "reserve-forge",
    "reserve-vault",
    "reserve-core"
  ],
  "reliefTargets": {
    "page-signal": [
      "high-pass",
      "archive-index",
      "page-signal",
      "rival-guard"
    ],
    "index-signal": [
      "cut-bridge",
      "index-signal",
      "center-forge"
    ]
  },
  "openings": [
    [
      "two-pass",
      [
        [
          "forge",
          "high-pass"
        ],
        [
          "store",
          "cut-bridge"
        ],
        [
          "page-signal",
          "high-pass"
        ],
        [
          "index-signal",
          "cut-bridge"
        ]
      ]
    ],
    [
      "relay-first",
      [
        [
          "store",
          "cut-bridge"
        ],
        [
          "forge",
          "high-pass"
        ],
        [
          "index-signal",
          "cut-bridge"
        ],
        [
          "page-signal",
          "high-pass"
        ]
      ]
    ],
    [
      "index-flank",
      [
        [
          "store",
          "archive-index"
        ],
        [
          "page-signal",
          "archive-index"
        ],
        [
          "lower-root",
          "store"
        ],
        [
          "index-signal",
          "cut-bridge"
        ]
      ]
    ]
  ],
  "note": "Upper trapped Page has independent High Pass or lower Archive Index path. Lower Index must recover hostile Cut Bridge or enemy Forge route. Rear enclave lateral; one crossing opens beside supplied West Watch Bastion (not directly the Store), so both sides must actually fight through defended outer watch before threatening Home supply. A second rival-side gate remains near Center Forge. Disclosed smaller rear70 still supplied production, no spawn. Player has three disclosed original Core roots; the exposed west-watch is a real root and opposing target, and isolated Relay garrisons start20. Some visible outer positions begin neutral rather than occupied: opening contest supports genuine relief before rear invasion."
};
