// Exact authored Null Siege, existing qualified rule only.
export const map={
  "id": "siege-null-corridor",
  "title": "The Silent Corridor",
  "player": "teal",
  "factions": [
    "teal",
    "copper"
  ],
  "nodes": [
    {
      "id": "home",
      "type": "core",
      "x": 15,
      "y": 480,
      "owner": "teal",
      "units": 30
    },
    {
      "id": "upper-forge",
      "type": "forge",
      "x": 145,
      "y": 80,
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
      "type": "vault",
      "x": 150,
      "y": 920,
      "owner": "teal",
      "units": 11
    },
    {
      "id": "west-relay",
      "type": "relay",
      "x": 175,
      "y": 490,
      "owner": "teal",
      "units": 9
    },
    {
      "id": "north-pass",
      "type": "relay",
      "x": 320,
      "y": 100,
      "owner": null,
      "units": 23
    },
    {
      "id": "south-pass",
      "type": "bastion",
      "x": 325,
      "y": 900,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "north-outpost",
      "type": "relay",
      "x": 475,
      "y": 95,
      "owner": "teal",
      "units": 15
    },
    {
      "id": "south-outpost",
      "type": "relay",
      "x": 485,
      "y": 930,
      "owner": "teal",
      "units": 15
    },
    {
      "id": "cross-junction",
      "type": "bastion",
      "x": 470,
      "y": 500,
      "owner": null,
      "units": 24
    },
    {
      "id": "north-choke",
      "type": "bastion",
      "x": 650,
      "y": 100,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "south-choke",
      "type": "forge",
      "x": 650,
      "y": 920,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "occupation-core",
      "type": "core",
      "x": 650,
      "y": 500,
      "owner": "copper",
      "units": 30
    },
    {
      "id": "forward-relay",
      "type": "relay",
      "x": 820,
      "y": 500,
      "owner": "copper",
      "units": 11
    },
    {
      "id": "reserve-core",
      "type": "core",
      "x": 970,
      "y": 80,
      "owner": "copper",
      "units": 33
    },
    {
      "id": "reserve-forge",
      "type": "forge",
      "x": 975,
      "y": 480,
      "owner": "copper",
      "units": 25
    },
    {
      "id": "reserve-vault",
      "type": "vault",
      "x": 970,
      "y": 925,
      "owner": "copper",
      "units": 28
    },
    {
      "id": "reserve-keep",
      "type": "bastion",
      "x": 815,
      "y": 925,
      "owner": "copper",
      "units": 20
    }
  ],
  "edges": [
    {
      "id": "home-upper-forge",
      "from": "home",
      "to": "upper-forge",
      "ticks": 78
    },
    {
      "id": "home-west-relay",
      "from": "home",
      "to": "west-relay",
      "ticks": 68
    },
    {
      "id": "depot-lower-root",
      "from": "lower-root",
      "to": "depot",
      "ticks": 70
    },
    {
      "id": "depot-west-relay",
      "from": "west-relay",
      "to": "depot",
      "ticks": 88
    },
    {
      "id": "north-pass-upper-forge",
      "from": "upper-forge",
      "to": "north-pass",
      "ticks": 110,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 0,
        "fastTicks": 44
      }
    },
    {
      "id": "depot-south-pass",
      "from": "depot",
      "to": "south-pass",
      "ticks": 105,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 120,
        "fastTicks": 49
      }
    },
    {
      "id": "north-outpost-north-pass",
      "from": "north-pass",
      "to": "north-outpost",
      "ticks": 74
    },
    {
      "id": "south-outpost-south-pass",
      "from": "south-pass",
      "to": "south-outpost",
      "ticks": 78
    },
    {
      "id": "cross-junction-west-relay",
      "from": "west-relay",
      "to": "cross-junction",
      "ticks": 96
    },
    {
      "id": "cross-junction-north-outpost",
      "from": "cross-junction",
      "to": "north-outpost",
      "ticks": 91
    },
    {
      "id": "cross-junction-south-outpost",
      "from": "cross-junction",
      "to": "south-outpost",
      "ticks": 91
    },
    {
      "id": "north-choke-north-outpost",
      "from": "north-outpost",
      "to": "north-choke",
      "ticks": 82
    },
    {
      "id": "south-choke-south-outpost",
      "from": "south-outpost",
      "to": "south-choke",
      "ticks": 83
    },
    {
      "id": "north-choke-occupation-core",
      "from": "north-choke",
      "to": "occupation-core",
      "ticks": 85
    },
    {
      "id": "occupation-core-south-choke",
      "from": "south-choke",
      "to": "occupation-core",
      "ticks": 86
    },
    {
      "id": "cross-junction-occupation-core",
      "from": "occupation-core",
      "to": "cross-junction",
      "ticks": 86
    },
    {
      "id": "forward-relay-occupation-core",
      "from": "occupation-core",
      "to": "forward-relay",
      "ticks": 65
    },
    {
      "id": "north-choke-reserve-core",
      "from": "north-choke",
      "to": "reserve-core",
      "ticks": 105
    },
    {
      "id": "reserve-keep-south-choke",
      "from": "south-choke",
      "to": "reserve-keep",
      "ticks": 84
    },
    {
      "id": "reserve-core-reserve-forge",
      "from": "reserve-core",
      "to": "reserve-forge",
      "ticks": 79
    },
    {
      "id": "reserve-forge-reserve-vault",
      "from": "reserve-forge",
      "to": "reserve-vault",
      "ticks": 83
    },
    {
      "id": "reserve-keep-reserve-vault",
      "from": "reserve-vault",
      "to": "reserve-keep",
      "ticks": 72
    }
  ],
  "objective": {
    "kind": "relief",
    "sites": [
      "north-outpost",
      "south-outpost"
    ],
    "roots": {
      "teal": [
        "occupation-core",
        "reserve-core"
      ],
      "copper": [
        "home",
        "lower-root"
      ]
    }
  },
  "gateEdges": [
    "north-choke-reserve-core",
    "reserve-keep-south-choke"
  ],
  "gateMode": "earned"
};
export const layout={
  "portrait": {
    "home": [
      480,
      15
    ],
    "upper-forge": [
      80,
      145
    ],
    "lower-root": [
      930,
      20
    ],
    "depot": [
      920,
      150
    ],
    "west-relay": [
      490,
      175
    ],
    "north-pass": [
      100,
      320
    ],
    "south-pass": [
      900,
      325
    ],
    "north-outpost": [
      95,
      475
    ],
    "south-outpost": [
      930,
      485
    ],
    "cross-junction": [
      500,
      470
    ],
    "north-choke": [
      100,
      650
    ],
    "south-choke": [
      920,
      650
    ],
    "occupation-core": [
      500,
      650
    ],
    "forward-relay": [
      500,
      820
    ],
    "reserve-core": [
      80,
      970
    ],
    "reserve-forge": [
      480,
      975
    ],
    "reserve-vault": [
      925,
      970
    ],
    "reserve-keep": [
      925,
      815
    ]
  },
  "landscape": {
    "home": [
      15,
      480
    ],
    "upper-forge": [
      145,
      80
    ],
    "lower-root": [
      20,
      930
    ],
    "depot": [
      150,
      920
    ],
    "west-relay": [
      175,
      490
    ],
    "north-pass": [
      320,
      100
    ],
    "south-pass": [
      325,
      900
    ],
    "north-outpost": [
      475,
      95
    ],
    "south-outpost": [
      485,
      930
    ],
    "cross-junction": [
      470,
      500
    ],
    "north-choke": [
      650,
      100
    ],
    "south-choke": [
      650,
      920
    ],
    "occupation-core": [
      650,
      500
    ],
    "forward-relay": [
      820,
      500
    ],
    "reserve-core": [
      970,
      80
    ],
    "reserve-forge": [
      975,
      480
    ],
    "reserve-vault": [
      970,
      925
    ],
    "reserve-keep": [
      815,
      925
    ]
  }
};
export const config={
  "doctrines": {
    "teal": "basic",
    "copper": "echo-root"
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
  "depot": "Depot",
  "west-relay": "West Relay",
  "north-pass": "North Pass",
  "south-pass": "South Pass",
  "north-outpost": "North Outpost",
  "south-outpost": "South Outpost",
  "cross-junction": "Cross Junction",
  "north-choke": "North Choke",
  "south-choke": "South Choke",
  "occupation-core": "Occupation Core",
  "forward-relay": "Forward Relay",
  "reserve-core": "Reserve Core",
  "reserve-forge": "Reserve Forge",
  "reserve-vault": "Reserve Vault",
  "reserve-keep": "Reserve Keep"
};
export const record={
  "id": "siege-null-corridor",
  "title": "The Silent Corridor",
  "sector": "null-meridian",
  "rankedSeed": 1,
  "rulesPin": "4af338cf68a13c092dbd1d8ee36a37812296c0a6",
  "objective": "Recover the isolated outposts or fight after rival relief; shared rear crossings open when one faction truly supplies both. Capture both opposing original roots or conquer.",
  "mastery": "First supplied relief yourself and real opposing root win.",
  "note": "Two genuinely different relief mechanisms: phased outer passes independently, or central contested Junction connects both isolated Relays. Rival supplied forward Core directly contests Junction and both enemy chokes. Rear reserves100+ visible, one longer upper crossing and one short lower passage. Alternate central physical supply observed in actual ordinary recovery; first-relief witnesses used outer passes; do not imply central first faster."
};
export const metadata={
  "sector": "null-meridian",
  "rear": [
    "reserve-core",
    "reserve-forge",
    "reserve-vault",
    "reserve-keep"
  ],
  "reliefTargets": {
    "north-outpost": [
      "north-pass",
      "cross-junction",
      "north-choke",
      "north-outpost"
    ],
    "south-outpost": [
      "south-pass",
      "cross-junction",
      "south-choke",
      "south-outpost"
    ]
  },
  "openings": [
    [
      "outer-pass-first",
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
          "north-outpost",
          "north-pass"
        ],
        [
          "south-outpost",
          "south-pass"
        ]
      ]
    ],
    [
      "center-relief",
      [
        [
          "home",
          "west-relay"
        ],
        [
          "north-outpost",
          "cross-junction"
        ],
        [
          "south-outpost",
          "cross-junction"
        ],
        [
          "west-relay",
          "cross-junction"
        ]
      ]
    ],
    [
      "center-first",
      [
        [
          "west-relay",
          "cross-junction"
        ],
        [
          "north-outpost",
          "cross-junction"
        ],
        [
          "south-outpost",
          "cross-junction"
        ],
        [
          "home",
          "west-relay"
        ]
      ]
    ]
  ],
  "note": "Two genuinely different relief mechanisms: phased outer passes independently, or central contested Junction connects both isolated Relays. Rival supplied forward Core directly contests Junction and both enemy chokes. Rear reserves100+ visible, one longer upper crossing and one short lower passage."
};
