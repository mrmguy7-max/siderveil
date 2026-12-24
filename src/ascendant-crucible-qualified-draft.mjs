// Exact original authored Crucible map and presentation, rule dispatch external.
export const map={
  "id": "ascendant-astral-pilot",
  "title": "The Crucible March",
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
      "id": "forge",
      "type": "forge",
      "x": 111,
      "y": 0,
      "owner": "teal",
      "units": 10
    },
    {
      "id": "north-light",
      "type": "relay",
      "x": 222,
      "y": 0,
      "owner": null,
      "units": 15
    },
    {
      "id": "bridge",
      "type": "relay",
      "x": 333,
      "y": 0,
      "owner": "teal",
      "units": 8
    },
    {
      "id": "sun-vault",
      "type": "vault",
      "x": 444,
      "y": 0,
      "owner": null,
      "units": 31
    },
    {
      "id": "sun-keep",
      "type": "bastion",
      "x": 556,
      "y": 0,
      "owner": null,
      "units": 29
    },
    {
      "id": "citadel-link",
      "type": "relay",
      "x": 667,
      "y": 0,
      "owner": null,
      "units": 19
    },
    {
      "id": "rival-forge",
      "type": "forge",
      "x": 778,
      "y": 0,
      "owner": "copper",
      "units": 11
    },
    {
      "id": "rival-relay",
      "type": "relay",
      "x": 889,
      "y": 0,
      "owner": "copper",
      "units": 10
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
      "id": "lower-home",
      "type": "core",
      "x": 0,
      "y": 1000,
      "owner": "teal",
      "units": 10
    },
    {
      "id": "reserve",
      "type": "vault",
      "x": 111,
      "y": 1000,
      "owner": "teal",
      "units": 10
    },
    {
      "id": "lower-wall",
      "type": "bastion",
      "x": 222,
      "y": 1000,
      "owner": "teal",
      "units": 9
    },
    {
      "id": "tide-light",
      "type": "relay",
      "x": 333,
      "y": 1000,
      "owner": null,
      "units": 18
    },
    {
      "id": "root-link",
      "type": "bastion",
      "x": 444,
      "y": 1000,
      "owner": null,
      "units": 20
    },
    {
      "id": "crown-light",
      "type": "relay",
      "x": 556,
      "y": 1000,
      "owner": null,
      "units": 23
    },
    {
      "id": "moon-vault",
      "type": "vault",
      "x": 667,
      "y": 1000,
      "owner": null,
      "units": 32
    },
    {
      "id": "moon-keep",
      "type": "bastion",
      "x": 778,
      "y": 1000,
      "owner": "copper",
      "units": 12
    },
    {
      "id": "rival-reserve",
      "type": "vault",
      "x": 889,
      "y": 1000,
      "owner": "copper",
      "units": 11
    },
    {
      "id": "rival-root",
      "type": "core",
      "x": 1000,
      "y": 1000,
      "owner": "copper",
      "units": 10
    }
  ],
  "edges": [
    {
      "id": "forge-home",
      "from": "home",
      "to": "forge",
      "ticks": 77
    },
    {
      "id": "forge-north-light",
      "from": "forge",
      "to": "north-light",
      "ticks": 86
    },
    {
      "id": "bridge-north-light",
      "from": "north-light",
      "to": "bridge",
      "ticks": 95
    },
    {
      "id": "bridge-sun-vault",
      "from": "bridge",
      "to": "sun-vault",
      "ticks": 104,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 0,
        "fastTicks": 42
      }
    },
    {
      "id": "sun-keep-sun-vault",
      "from": "sun-vault",
      "to": "sun-keep",
      "ticks": 84
    },
    {
      "id": "citadel-link-sun-keep",
      "from": "sun-keep",
      "to": "citadel-link",
      "ticks": 93
    },
    {
      "id": "citadel-link-rival-forge",
      "from": "citadel-link",
      "to": "rival-forge",
      "ticks": 102
    },
    {
      "id": "rival-forge-rival-relay",
      "from": "rival-forge",
      "to": "rival-relay",
      "ticks": 82
    },
    {
      "id": "rival-home-rival-relay",
      "from": "rival-relay",
      "to": "rival-home",
      "ticks": 91
    },
    {
      "id": "lower-home-reserve",
      "from": "lower-home",
      "to": "reserve",
      "ticks": 88
    },
    {
      "id": "lower-wall-reserve",
      "from": "reserve",
      "to": "lower-wall",
      "ticks": 97
    },
    {
      "id": "lower-wall-tide-light",
      "from": "lower-wall",
      "to": "tide-light",
      "ticks": 77
    },
    {
      "id": "root-link-tide-light",
      "from": "tide-light",
      "to": "root-link",
      "ticks": 86
    },
    {
      "id": "crown-light-root-link",
      "from": "root-link",
      "to": "crown-light",
      "ticks": 95
    },
    {
      "id": "crown-light-moon-vault",
      "from": "crown-light",
      "to": "moon-vault",
      "ticks": 104,
      "window": {
        "period": 240,
        "fastDuration": 80,
        "offset": 120,
        "fastTicks": 46
      }
    },
    {
      "id": "moon-keep-moon-vault",
      "from": "moon-vault",
      "to": "moon-keep",
      "ticks": 84
    },
    {
      "id": "moon-keep-rival-reserve",
      "from": "moon-keep",
      "to": "rival-reserve",
      "ticks": 93
    },
    {
      "id": "rival-reserve-rival-root",
      "from": "rival-reserve",
      "to": "rival-root",
      "ticks": 102
    },
    {
      "id": "home-lower-home",
      "from": "home",
      "to": "lower-home",
      "ticks": 82
    },
    {
      "id": "lower-wall-north-light",
      "from": "north-light",
      "to": "lower-wall",
      "ticks": 88
    },
    {
      "id": "bridge-tide-light",
      "from": "bridge",
      "to": "tide-light",
      "ticks": 82
    },
    {
      "id": "root-link-sun-vault",
      "from": "sun-vault",
      "to": "root-link",
      "ticks": 95
    },
    {
      "id": "citadel-link-moon-vault",
      "from": "citadel-link",
      "to": "moon-vault",
      "ticks": 89
    },
    {
      "id": "moon-keep-rival-forge",
      "from": "rival-forge",
      "to": "moon-keep",
      "ticks": 82
    },
    {
      "id": "rival-home-rival-root",
      "from": "rival-home",
      "to": "rival-root",
      "ticks": 84
    }
  ],
  "objective": {
    "kind": "sequence",
    "stages": [
      {
        "kind": "circuit",
        "nodes": [
          "north-light",
          "tide-light",
          "crown-light"
        ],
        "scoreGoal": 125,
        "periodTicks": 20
      },
      {
        "kind": "commit",
        "sites": [
          "sun-vault",
          "moon-vault"
        ],
        "scoreGoal": 100,
        "minGarrison": 14,
        "siteGoals": {
          "sun-vault": 50,
          "moon-vault": 50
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
    "forge": [
      250,
      0
    ],
    "north-light": [
      500,
      0
    ],
    "bridge": [
      750,
      0
    ],
    "sun-vault": [
      1000,
      0
    ],
    "sun-keep": [
      1000,
      1000
    ],
    "citadel-link": [
      750,
      1000
    ],
    "rival-forge": [
      500,
      1000
    ],
    "rival-relay": [
      250,
      1000
    ],
    "rival-home": [
      0,
      1000
    ],
    "lower-home": [
      0,
      333
    ],
    "reserve": [
      195,
      333
    ],
    "lower-wall": [
      390,
      333
    ],
    "tide-light": [
      585,
      333
    ],
    "root-link": [
      780,
      333
    ],
    "crown-light": [
      780,
      667
    ],
    "moon-vault": [
      585,
      667
    ],
    "moon-keep": [
      390,
      667
    ],
    "rival-reserve": [
      195,
      667
    ],
    "rival-root": [
      0,
      667
    ]
  },
  "landscape": {
    "home": [
      0,
      0
    ],
    "forge": [
      111,
      0
    ],
    "north-light": [
      222,
      0
    ],
    "bridge": [
      333,
      0
    ],
    "sun-vault": [
      444,
      0
    ],
    "sun-keep": [
      556,
      0
    ],
    "citadel-link": [
      667,
      0
    ],
    "rival-forge": [
      778,
      0
    ],
    "rival-relay": [
      889,
      0
    ],
    "rival-home": [
      1000,
      0
    ],
    "lower-home": [
      0,
      1000
    ],
    "reserve": [
      111,
      1000
    ],
    "lower-wall": [
      222,
      1000
    ],
    "tide-light": [
      333,
      1000
    ],
    "root-link": [
      444,
      1000
    ],
    "crown-light": [
      556,
      1000
    ],
    "moon-vault": [
      667,
      1000
    ],
    "moon-keep": [
      778,
      1000
    ],
    "rival-reserve": [
      889,
      1000
    ],
    "rival-root": [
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
    "forge": [
      111,
      65
    ],
    "north-light": [
      222,
      0
    ],
    "bridge": [
      333,
      110
    ],
    "sun-vault": [
      444,
      205
    ],
    "sun-keep": [
      556,
      130
    ],
    "citadel-link": [
      667,
      25
    ],
    "rival-forge": [
      778,
      95
    ],
    "rival-relay": [
      889,
      190
    ],
    "rival-home": [
      1000,
      50
    ],
    "lower-home": [
      0,
      815
    ],
    "reserve": [
      111,
      935
    ],
    "lower-wall": [
      222,
      1000
    ],
    "tide-light": [
      333,
      890
    ],
    "root-link": [
      444,
      785
    ],
    "crown-light": [
      556,
      875
    ],
    "moon-vault": [
      667,
      985
    ],
    "moon-keep": [
      778,
      905
    ],
    "rival-reserve": [
      889,
      795
    ],
    "rival-root": [
      1000,
      950
    ]
  },
  "portrait": {
    "home": [
      0,
      20
    ],
    "forge": [
      250,
      25
    ],
    "north-light": [
      500,
      35
    ],
    "bridge": [
      750,
      15
    ],
    "sun-vault": [
      1000,
      40
    ],
    "sun-keep": [
      1000,
      975
    ],
    "citadel-link": [
      750,
      985
    ],
    "rival-forge": [
      500,
      970
    ],
    "rival-relay": [
      250,
      970
    ],
    "rival-home": [
      0,
      980
    ],
    "lower-home": [
      0,
      353
    ],
    "reserve": [
      195,
      308
    ],
    "lower-wall": [
      390,
      368
    ],
    "tide-light": [
      585,
      318
    ],
    "root-link": [
      780,
      373
    ],
    "crown-light": [
      780,
      642
    ],
    "moon-vault": [
      585,
      682
    ],
    "moon-keep": [
      390,
      637
    ],
    "rival-reserve": [
      195,
      697
    ],
    "rival-root": [
      0,
      647
    ]
  }
};
export const metadata={
  "rivalDoctrines": {
    "copper": "echo-root"
  },
  "note": "Two parallel supply fronts and cross-links. Earn supplied Circuit125 through marked Relays, then pay50 at each differently routed Vault while maintaining14 garrison. Same territory/packets persist. Opposing Keeps remain optional strategic positions, not a third goal."
};
export const labels={
  "home": "Home",
  "forge": "Forge",
  "north-light": "North Light",
  "bridge": "Bridge",
  "sun-vault": "Sun Vault",
  "sun-keep": "Sun Keep",
  "citadel-link": "Citadel Link",
  "rival-forge": "Rival Forge",
  "rival-relay": "Rival Relay",
  "rival-home": "Rival Home",
  "lower-home": "Lower Home",
  "reserve": "Reserve",
  "lower-wall": "Lower Wall",
  "tide-light": "Tide Light",
  "root-link": "Root Link",
  "crown-light": "Crown Light",
  "moon-vault": "Moon Vault",
  "moon-keep": "Moon Keep",
  "rival-reserve": "Rival Reserve",
  "rival-root": "Rival Root"
};
export const config={
  "seed": 1,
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
export const record={
  "id": "ascendant-astral-pilot",
  "title": "The Crucible March",
  "sector": "astral-foundry",
  "rankedSeed": 1,
  "note": "Two parallel supply fronts and cross-links. Earn supplied Circuit125 through marked Relays, then pay50 at each differently routed Vault while maintaining14 garrison. Same territory/packets persist. Opposing Keeps remain optional strategic positions, not a third goal.",
  "specialist": "Exact bounded v2 rival on original terrain, system-qualified, no visible pressure stacking."
};
