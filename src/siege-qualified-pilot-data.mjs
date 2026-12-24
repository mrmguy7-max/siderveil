// Exact qualified Siege pilot; rule implementation external approved pin.
export const map={
  "id": "siege-relief-theatre",
  "title": "The Broken Frontier",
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
      "units": 28
    },
    {
      "id": "repair-forge",
      "type": "forge",
      "x": 125,
      "y": 0,
      "owner": "teal",
      "units": 12
    },
    {
      "id": "west-pass",
      "type": "relay",
      "x": 250,
      "y": 0,
      "owner": null,
      "units": 25
    },
    {
      "id": "north-choke",
      "type": "bastion",
      "x": 375,
      "y": 0,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "north-deploy",
      "type": "relay",
      "x": 500,
      "y": 0,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "occupation-core",
      "type": "core",
      "x": 625,
      "y": 0,
      "owner": "copper",
      "units": 30
    },
    {
      "id": "forward-guard",
      "type": "bastion",
      "x": 750,
      "y": 0,
      "owner": "copper",
      "units": 15
    },
    {
      "id": "reserve-forge",
      "type": "forge",
      "x": 875,
      "y": 0,
      "owner": "copper",
      "units": 26
    },
    {
      "id": "reserve-core",
      "type": "core",
      "x": 1000,
      "y": 0,
      "owner": "copper",
      "units": 33
    },
    {
      "id": "south-home",
      "type": "core",
      "x": 0,
      "y": 1000,
      "owner": "teal",
      "units": 11
    },
    {
      "id": "supply-depot",
      "type": "vault",
      "x": 125,
      "y": 1000,
      "owner": "teal",
      "units": 11
    },
    {
      "id": "south-pass",
      "type": "relay",
      "x": 250,
      "y": 1000,
      "owner": "copper",
      "units": 14
    },
    {
      "id": "south-choke",
      "type": "bastion",
      "x": 375,
      "y": 1000,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "south-deploy",
      "type": "forge",
      "x": 500,
      "y": 1000,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "siege-forge",
      "type": "forge",
      "x": 625,
      "y": 1000,
      "owner": "copper",
      "units": 11
    },
    {
      "id": "forward-relay",
      "type": "relay",
      "x": 750,
      "y": 1000,
      "owner": "copper",
      "units": 13
    },
    {
      "id": "reserve-vault",
      "type": "vault",
      "x": 875,
      "y": 1000,
      "owner": "copper",
      "units": 32
    },
    {
      "id": "reserve-keep",
      "type": "bastion",
      "x": 1000,
      "y": 1000,
      "owner": "copper",
      "units": 22
    },
    {
      "id": "north-outpost",
      "type": "relay",
      "x": 260,
      "y": 360,
      "owner": "teal",
      "units": 15
    },
    {
      "id": "south-outpost",
      "type": "relay",
      "x": 395,
      "y": 660,
      "owner": "teal",
      "units": 15
    }
  ],
  "edges": [
    {
      "id": "home-repair-forge",
      "from": "home",
      "to": "repair-forge",
      "ticks": 78
    },
    {
      "id": "repair-forge-west-pass",
      "from": "repair-forge",
      "to": "west-pass",
      "ticks": 86
    },
    {
      "id": "north-choke-west-pass",
      "from": "west-pass",
      "to": "north-choke",
      "ticks": 94
    },
    {
      "id": "north-choke-north-deploy",
      "from": "north-choke",
      "to": "north-deploy",
      "ticks": 102
    },
    {
      "id": "north-deploy-occupation-core",
      "from": "north-deploy",
      "to": "occupation-core",
      "ticks": 83
    },
    {
      "id": "forward-guard-occupation-core",
      "from": "occupation-core",
      "to": "forward-guard",
      "ticks": 91
    },
    {
      "id": "forward-guard-reserve-forge",
      "from": "forward-guard",
      "to": "reserve-forge",
      "ticks": 99
    },
    {
      "id": "reserve-core-reserve-forge",
      "from": "reserve-forge",
      "to": "reserve-core",
      "ticks": 80
    },
    {
      "id": "south-home-supply-depot",
      "from": "south-home",
      "to": "supply-depot",
      "ticks": 87
    },
    {
      "id": "south-pass-supply-depot",
      "from": "supply-depot",
      "to": "south-pass",
      "ticks": 95
    },
    {
      "id": "south-choke-south-pass",
      "from": "south-pass",
      "to": "south-choke",
      "ticks": 103
    },
    {
      "id": "south-choke-south-deploy",
      "from": "south-choke",
      "to": "south-deploy",
      "ticks": 84
    },
    {
      "id": "siege-forge-south-deploy",
      "from": "south-deploy",
      "to": "siege-forge",
      "ticks": 92
    },
    {
      "id": "forward-relay-siege-forge",
      "from": "siege-forge",
      "to": "forward-relay",
      "ticks": 100
    },
    {
      "id": "forward-relay-reserve-vault",
      "from": "forward-relay",
      "to": "reserve-vault",
      "ticks": 81
    },
    {
      "id": "reserve-keep-reserve-vault",
      "from": "reserve-vault",
      "to": "reserve-keep",
      "ticks": 89
    },
    {
      "id": "home-south-home",
      "from": "home",
      "to": "south-home",
      "ticks": 80
    },
    {
      "id": "north-deploy-south-deploy",
      "from": "north-deploy",
      "to": "south-deploy",
      "ticks": 86
    },
    {
      "id": "forward-guard-forward-relay",
      "from": "forward-guard",
      "to": "forward-relay",
      "ticks": 83
    },
    {
      "id": "reserve-core-reserve-keep",
      "from": "reserve-core",
      "to": "reserve-keep",
      "ticks": 82
    },
    {
      "id": "north-outpost-west-pass",
      "from": "west-pass",
      "to": "north-outpost",
      "ticks": 80
    },
    {
      "id": "north-choke-north-outpost",
      "from": "north-choke",
      "to": "north-outpost",
      "ticks": 86
    },
    {
      "id": "south-outpost-south-pass",
      "from": "south-pass",
      "to": "south-outpost",
      "ticks": 79
    },
    {
      "id": "south-choke-south-outpost",
      "from": "south-choke",
      "to": "south-outpost",
      "ticks": 85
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
        "south-home"
      ]
    }
  },
  "gateEdges": [
    "forward-guard-reserve-forge",
    "forward-relay-reserve-vault"
  ],
  "gateMode": "earned"
};
export const layout={
  "portrait": {
    "home": [
      0,
      0
    ],
    "repair-forge": [
      220,
      0
    ],
    "west-pass": [
      460,
      0
    ],
    "north-choke": [
      1000,
      0
    ],
    "north-deploy": [
      1000,
      1000
    ],
    "occupation-core": [
      750,
      1000
    ],
    "forward-guard": [
      500,
      1000
    ],
    "reserve-forge": [
      250,
      1000
    ],
    "reserve-core": [
      0,
      1000
    ],
    "south-home": [
      0,
      330
    ],
    "supply-depot": [
      220,
      330
    ],
    "south-pass": [
      460,
      330
    ],
    "south-choke": [
      760,
      330
    ],
    "south-deploy": [
      800,
      660
    ],
    "siege-forge": [
      600,
      660
    ],
    "forward-relay": [
      400,
      660
    ],
    "reserve-vault": [
      200,
      660
    ],
    "reserve-keep": [
      0,
      660
    ],
    "north-outpost": [
      720,
      130
    ],
    "south-outpost": [
      580,
      480
    ]
  },
  "landscape": {
    "home": [
      0,
      0
    ],
    "repair-forge": [
      125,
      0
    ],
    "west-pass": [
      250,
      0
    ],
    "north-choke": [
      375,
      0
    ],
    "north-deploy": [
      500,
      0
    ],
    "occupation-core": [
      625,
      0
    ],
    "forward-guard": [
      750,
      0
    ],
    "reserve-forge": [
      875,
      0
    ],
    "reserve-core": [
      1000,
      0
    ],
    "south-home": [
      0,
      1000
    ],
    "supply-depot": [
      125,
      1000
    ],
    "south-pass": [
      250,
      1000
    ],
    "south-choke": [
      375,
      1000
    ],
    "south-deploy": [
      500,
      1000
    ],
    "siege-forge": [
      625,
      1000
    ],
    "forward-relay": [
      750,
      1000
    ],
    "reserve-vault": [
      875,
      1000
    ],
    "reserve-keep": [
      1000,
      1000
    ],
    "north-outpost": [
      260,
      360
    ],
    "south-outpost": [
      395,
      660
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
  "repair-forge": "Repair Forge",
  "west-pass": "West Pass",
  "north-choke": "North Choke",
  "north-deploy": "North Deploy",
  "occupation-core": "Occupation Core",
  "forward-guard": "Forward Guard",
  "reserve-forge": "Reserve Forge",
  "reserve-core": "Reserve Core",
  "south-home": "South Home",
  "supply-depot": "Supply Depot",
  "south-pass": "South Pass",
  "south-choke": "South Choke",
  "south-deploy": "South Deploy",
  "siege-forge": "Siege Forge",
  "forward-relay": "Forward Relay",
  "reserve-vault": "Reserve Vault",
  "reserve-keep": "Reserve Keep",
  "north-outpost": "North Outpost",
  "south-outpost": "South Outpost"
};
export const record={
  "id": "siege-relief-theatre",
  "title": "The Broken Frontier",
  "sector": "astral-foundry",
  "rankedSeed": 5,
  "rulesPin": "4af338cf68a13c092dbd1d8ee36a37812296c0a6",
  "objective": "Recover both cut Relay outposts or deny the rival relief. First side with both genuinely supplied opens shared reserve crossings. Win by taking both original enemy Core roots (or legitimate conquest).",
  "mastery": "Open shared crossings by your own actual first supplied relief and then win by taking both original enemy Core roots.",
  "note": "Rival rear reserve exists at t0: 113 units locally supplied. No spawn or hidden force. West Pass neutral25, South Pass rival-held14. Both marked player Relay outposts15 start disconnected. Alternate opening capture from Forge/Depot then outpost support is actual single-source legal and viable all tiers."
};
