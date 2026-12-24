// Exact regional Siege. Existing approved rules only.
export const map={
  "id": "siege-crown-convergence",
  "title": "Crown Under Siege",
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
      "y": 90,
      "owner": "teal",
      "units": 29
    },
    {
      "id": "upper-forge",
      "type": "forge",
      "x": 170,
      "y": 85,
      "owner": "teal",
      "units": 13
    },
    {
      "id": "lower-root",
      "type": "core",
      "x": 20,
      "y": 930,
      "owner": "teal",
      "units": 11
    },
    {
      "id": "depot",
      "type": "forge",
      "x": 180,
      "y": 920,
      "owner": "teal",
      "units": 12
    },
    {
      "id": "middle-guard",
      "type": "core",
      "x": 170,
      "y": 500,
      "owner": "teal",
      "units": 20
    },
    {
      "id": "west-junction",
      "type": "relay",
      "x": 325,
      "y": 500,
      "owner": "teal",
      "units": 15
    },
    {
      "id": "north-pass",
      "type": "relay",
      "x": 350,
      "y": 85,
      "owner": null,
      "units": 20
    },
    {
      "id": "north-seal",
      "type": "relay",
      "x": 520,
      "y": 85,
      "owner": "teal",
      "units": 20
    },
    {
      "id": "south-pass",
      "type": "relay",
      "x": 355,
      "y": 920,
      "owner": "copper",
      "units": 14
    },
    {
      "id": "south-seal",
      "type": "relay",
      "x": 520,
      "y": 920,
      "owner": "teal",
      "units": 20
    },
    {
      "id": "north-wall",
      "type": "bastion",
      "x": 730,
      "y": 85,
      "owner": null,
      "units": 12
    },
    {
      "id": "south-wall",
      "type": "forge",
      "x": 730,
      "y": 920,
      "owner": null,
      "units": 13
    },
    {
      "id": "occupation-core",
      "type": "core",
      "x": 970,
      "y": 500,
      "owner": "copper",
      "units": 30
    },
    {
      "id": "forward-relay",
      "type": "relay",
      "x": 815,
      "y": 500,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "rival-forge",
      "type": "forge",
      "x": 970,
      "y": 90,
      "owner": "copper",
      "units": 10
    },
    {
      "id": "rival-store",
      "type": "vault",
      "x": 970,
      "y": 925,
      "owner": null,
      "units": 10
    },
    {
      "id": "reserve-core",
      "type": "core",
      "x": 515,
      "y": 500,
      "owner": "copper",
      "units": 28
    },
    {
      "id": "reserve-forge",
      "type": "forge",
      "x": 515,
      "y": 300,
      "owner": "copper",
      "units": 18
    },
    {
      "id": "reserve-vault",
      "type": "vault",
      "x": 515,
      "y": 700,
      "owner": "copper",
      "units": 20
    },
    {
      "id": "reserve-keep",
      "type": "bastion",
      "x": 650,
      "y": 500,
      "owner": "copper",
      "units": 16
    }
  ],
  "edges": [
    {
      "id": "home-upper-forge",
      "from": "home",
      "to": "upper-forge",
      "ticks": 68
    },
    {
      "id": "depot-lower-root",
      "from": "lower-root",
      "to": "depot",
      "ticks": 68
    },
    {
      "id": "home-middle-guard",
      "from": "home",
      "to": "middle-guard",
      "ticks": 83
    },
    {
      "id": "lower-root-middle-guard",
      "from": "lower-root",
      "to": "middle-guard",
      "ticks": 84
    },
    {
      "id": "middle-guard-west-junction",
      "from": "middle-guard",
      "to": "west-junction",
      "ticks": 77
    },
    {
      "id": "north-pass-upper-forge",
      "from": "upper-forge",
      "to": "north-pass",
      "ticks": 90
    },
    {
      "id": "depot-south-pass",
      "from": "depot",
      "to": "south-pass",
      "ticks": 90
    },
    {
      "id": "north-pass-north-seal",
      "from": "north-pass",
      "to": "north-seal",
      "ticks": 76
    },
    {
      "id": "south-pass-south-seal",
      "from": "south-pass",
      "to": "south-seal",
      "ticks": 76
    },
    {
      "id": "north-pass-west-junction",
      "from": "west-junction",
      "to": "north-pass",
      "ticks": 91
    },
    {
      "id": "south-pass-west-junction",
      "from": "west-junction",
      "to": "south-pass",
      "ticks": 92
    },
    {
      "id": "north-seal-north-wall",
      "from": "north-seal",
      "to": "north-wall",
      "ticks": 86
    },
    {
      "id": "south-seal-south-wall",
      "from": "south-seal",
      "to": "south-wall",
      "ticks": 84
    },
    {
      "id": "north-wall-rival-forge",
      "from": "north-wall",
      "to": "rival-forge",
      "ticks": 72
    },
    {
      "id": "occupation-core-rival-forge",
      "from": "rival-forge",
      "to": "occupation-core",
      "ticks": 87
    },
    {
      "id": "rival-store-south-wall",
      "from": "south-wall",
      "to": "rival-store",
      "ticks": 71
    },
    {
      "id": "occupation-core-rival-store",
      "from": "rival-store",
      "to": "occupation-core",
      "ticks": 86
    },
    {
      "id": "forward-relay-occupation-core",
      "from": "occupation-core",
      "to": "forward-relay",
      "ticks": 64
    },
    {
      "id": "forward-relay-north-wall",
      "from": "north-wall",
      "to": "forward-relay",
      "ticks": 90
    },
    {
      "id": "forward-relay-south-wall",
      "from": "south-wall",
      "to": "forward-relay",
      "ticks": 91
    },
    {
      "id": "forward-relay-reserve-keep",
      "from": "forward-relay",
      "to": "reserve-keep",
      "ticks": 73
    },
    {
      "id": "reserve-core-reserve-forge",
      "from": "reserve-core",
      "to": "reserve-forge",
      "ticks": 72
    },
    {
      "id": "reserve-core-reserve-vault",
      "from": "reserve-core",
      "to": "reserve-vault",
      "ticks": 73
    },
    {
      "id": "reserve-core-reserve-keep",
      "from": "reserve-core",
      "to": "reserve-keep",
      "ticks": 65
    },
    {
      "id": "reserve-vault-west-junction",
      "from": "west-junction",
      "to": "reserve-vault",
      "ticks": 145
    }
  ],
  "objective": {
    "kind": "relief",
    "sites": [
      "north-seal",
      "south-seal"
    ],
    "roots": {
      "teal": [
        "occupation-core",
        "reserve-core"
      ],
      "copper": [
        "home",
        "lower-root",
        "middle-guard"
      ]
    }
  },
  "gateEdges": [
    "reserve-vault-west-junction",
    "forward-relay-reserve-keep"
  ],
  "gateMode": "earned"
};
export const layout={
  "portrait": {
    "home": [
      0,
      0
    ],
    "upper-forge": [
      180,
      200
    ],
    "lower-root": [
      1000,
      0
    ],
    "depot": [
      810,
      200
    ],
    "middle-guard": [
      500,
      0
    ],
    "west-junction": [
      500,
      250
    ],
    "north-pass": [
      0,
      390
    ],
    "north-seal": [
      180,
      550
    ],
    "south-pass": [
      1000,
      390
    ],
    "south-seal": [
      810,
      550
    ],
    "north-wall": [
      0,
      790
    ],
    "south-wall": [
      1000,
      790
    ],
    "occupation-core": [
      500,
      1000
    ],
    "forward-relay": [
      300,
      850
    ],
    "rival-forge": [
      180,
      1000
    ],
    "rival-store": [
      810,
      1000
    ],
    "reserve-core": [
      500,
      500
    ],
    "reserve-forge": [
      300,
      500
    ],
    "reserve-vault": [
      700,
      500
    ],
    "reserve-keep": [
      500,
      700
    ]
  },
  "landscape": {
    "home": [
      20,
      90
    ],
    "upper-forge": [
      170,
      85
    ],
    "lower-root": [
      20,
      930
    ],
    "depot": [
      180,
      920
    ],
    "middle-guard": [
      170,
      500
    ],
    "west-junction": [
      325,
      500
    ],
    "north-pass": [
      350,
      85
    ],
    "north-seal": [
      520,
      85
    ],
    "south-pass": [
      355,
      920
    ],
    "south-seal": [
      520,
      920
    ],
    "north-wall": [
      730,
      85
    ],
    "south-wall": [
      730,
      920
    ],
    "occupation-core": [
      970,
      500
    ],
    "forward-relay": [
      815,
      500
    ],
    "rival-forge": [
      970,
      90
    ],
    "rival-store": [
      970,
      925
    ],
    "reserve-core": [
      515,
      500
    ],
    "reserve-forge": [
      390,
      300
    ],
    "reserve-vault": [
      580,
      700
    ],
    "reserve-keep": [
      650,
      500
    ]
  }
};
export const config={
  "doctrines": {
    "teal": "basic",
    "copper": "expansion"
  },
  "ai": {
    "copper": {
      "policy": "expansion"
    }
  }
};
export const labels={
  "home": "Home",
  "upper-forge": "Upper Forge",
  "lower-root": "Lower Root",
  "depot": "South Forge",
  "middle-guard": "Middle Guard Core",
  "west-junction": "West Junction",
  "north-pass": "North Pass",
  "north-seal": "North Seal",
  "south-pass": "South Pass",
  "south-seal": "South Seal",
  "north-wall": "North Wall",
  "south-wall": "South Wall",
  "occupation-core": "Occupation Core",
  "forward-relay": "Forward Relay",
  "rival-forge": "Rival Forge",
  "rival-store": "Rival Store",
  "reserve-core": "Reserve Core",
  "reserve-forge": "Reserve Forge",
  "reserve-vault": "Reserve Vault",
  "reserve-keep": "Reserve Keep"
};
export const record={
  "id": "siege-crown-convergence",
  "title": "Crown Under Siege",
  "sector": "sovereign-convergence",
  "rankedSeed": 1,
  "rulesPin": "4af338cf68a13c092dbd1d8ee36a37812296c0a6",
  "objective": "Recover the isolated Relays or fight after rival relief. Both shared crossings open after one faction truly supplies both marks. Capture both opposing original roots or conquer; three of your own initial Core sites are enemy objectives.",
  "mastery": "First supplied relief yourself and real opposing root win.",
  "note": "Perimeter relief with central sealed reserve. West Junction opens longer exposed route to lower reserve Vault (not instant Core contact); rival short Keep crossing. Actual distinct entry roles and travel, rival may counter through Vault, player can seize it before central root. Existing visible supplied rear82, no spawn. Player has three disclosed original Core roots; the exposed middle-guard is a real root and opposing target, and isolated Relay garrisons start20. Some visible outer positions begin neutral rather than occupied: opening contest supports genuine relief before rear invasion. Southern staging site is a productive Forge, not a high-capacity Vault dead end. The visible reserve Vault remains in the sealed central sector. Fixed seed1 all3 idle natural enemy losses; some other unranked Learning seeds reached time limit. South Forge reduces static two-site stalemate, central reserve remains Vault. "
};
export const metadata={
  "sector": "sovereign-convergence",
  "rear": [
    "reserve-core",
    "reserve-forge",
    "reserve-vault",
    "reserve-keep"
  ],
  "reliefTargets": {
    "north-seal": [
      "north-pass",
      "west-junction",
      "north-seal",
      "north-wall"
    ],
    "south-seal": [
      "south-pass",
      "west-junction",
      "south-seal",
      "south-wall"
    ]
  },
  "openings": [
    [
      "outer-support",
      [
        [
          "upper-forge",
          "north-pass"
        ],
        [
          "depot",
          "south-pass"
        ],
        [
          "north-seal",
          "north-pass"
        ],
        [
          "south-seal",
          "south-pass"
        ]
      ]
    ],
    [
      "south-support",
      [
        [
          "depot",
          "south-pass"
        ],
        [
          "upper-forge",
          "north-pass"
        ],
        [
          "south-seal",
          "south-pass"
        ],
        [
          "north-seal",
          "north-pass"
        ]
      ]
    ],
    [
      "junction-race",
      [
        [
          "home",
          "middle-guard"
        ],
        [
          "middle-guard",
          "west-junction"
        ],
        [
          "north-seal",
          "north-pass"
        ],
        [
          "south-seal",
          "south-pass"
        ]
      ]
    ]
  ],
  "note": "Perimeter relief with central sealed reserve. West Junction opens longer exposed route to lower reserve Vault (not instant Core contact); rival short Keep crossing. Actual distinct entry roles and travel, rival may counter through Vault, player can seize it before central root. Existing visible supplied rear82, no spawn. Player has three disclosed original Core roots; the exposed middle-guard is a real root and opposing target, and isolated Relay garrisons start20. Some visible outer positions begin neutral rather than occupied: opening contest supports genuine relief before rear invasion. Southern staging site is a productive Forge, not a high-capacity Vault dead end. The visible reserve Vault remains in the sealed central sector."
};
