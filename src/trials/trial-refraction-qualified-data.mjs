// Exact authored Trial map.
export const maps=[
  {
    "id": "trial-refraction-broken-light",
    "title": "Broken Light",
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
        "y": 490,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "raid-forge",
        "type": "forge",
        "x": 165,
        "y": 80,
        "owner": "teal",
        "units": 13
      },
      {
        "id": "raid-pass",
        "type": "relay",
        "x": 360,
        "y": 70,
        "owner": null,
        "units": 8
      },
      {
        "id": "mid-relay",
        "type": "relay",
        "x": 235,
        "y": 490,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "lower-root",
        "type": "core",
        "x": 20,
        "y": 930,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "dark-gate",
        "type": "bastion",
        "x": 265,
        "y": 920,
        "owner": null,
        "units": 12
      },
      {
        "id": "dark-beacon",
        "type": "relay",
        "x": 500,
        "y": 930,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "copper-rootlink",
        "type": "relay",
        "x": 735,
        "y": 70,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "copper-beacon",
        "type": "relay",
        "x": 550,
        "y": 325,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "shared-lens",
        "type": "relay",
        "x": 515,
        "y": 570,
        "owner": null,
        "units": 23
      },
      {
        "id": "rival-home",
        "type": "core",
        "x": 970,
        "y": 90,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-shield",
        "type": "bastion",
        "x": 770,
        "y": 550,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-reserve",
        "type": "vault",
        "x": 765,
        "y": 925,
        "owner": null,
        "units": 19
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 975,
        "y": 925,
        "owner": "copper",
        "units": 9
      }
    ],
    "edges": [
      {
        "id": "home-raid-forge",
        "from": "home",
        "to": "raid-forge",
        "ticks": 80
      },
      {
        "id": "home-mid-relay",
        "from": "home",
        "to": "mid-relay",
        "ticks": 65
      },
      {
        "id": "raid-forge-raid-pass",
        "from": "raid-forge",
        "to": "raid-pass",
        "ticks": 65
      },
      {
        "id": "copper-rootlink-raid-pass",
        "from": "raid-pass",
        "to": "copper-rootlink",
        "ticks": 120,
        "window": {
          "period": 240,
          "fastDuration": 90,
          "offset": 100,
          "fastTicks": 44
        }
      },
      {
        "id": "mid-relay-shared-lens",
        "from": "mid-relay",
        "to": "shared-lens",
        "ticks": 88
      },
      {
        "id": "dark-gate-lower-root",
        "from": "lower-root",
        "to": "dark-gate",
        "ticks": 70
      },
      {
        "id": "dark-beacon-dark-gate",
        "from": "dark-gate",
        "to": "dark-beacon",
        "ticks": 75
      },
      {
        "id": "dark-beacon-shared-lens",
        "from": "dark-beacon",
        "to": "shared-lens",
        "ticks": 93
      },
      {
        "id": "dark-gate-mid-relay",
        "from": "mid-relay",
        "to": "dark-gate",
        "ticks": 85
      },
      {
        "id": "copper-rootlink-rival-home",
        "from": "rival-home",
        "to": "copper-rootlink",
        "ticks": 68
      },
      {
        "id": "copper-beacon-copper-rootlink",
        "from": "copper-rootlink",
        "to": "copper-beacon",
        "ticks": 82
      },
      {
        "id": "rival-home-rival-shield",
        "from": "rival-home",
        "to": "rival-shield",
        "ticks": 85
      },
      {
        "id": "rival-shield-shared-lens",
        "from": "rival-shield",
        "to": "shared-lens",
        "ticks": 81
      },
      {
        "id": "rival-reserve-rival-root",
        "from": "rival-root",
        "to": "rival-reserve",
        "ticks": 68
      },
      {
        "id": "dark-beacon-rival-reserve",
        "from": "rival-reserve",
        "to": "dark-beacon",
        "ticks": 95
      },
      {
        "id": "rival-reserve-rival-shield",
        "from": "rival-shield",
        "to": "rival-reserve",
        "ticks": 88
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "dark-beacon",
        "copper-beacon",
        "shared-lens"
      ],
      "scoreGoal": 125,
      "periodTicks": 20
    }
  }
];
export const layouts={
  "trial-refraction-broken-light": {
    "portrait": {
      "home": [
        490,
        20
      ],
      "raid-forge": [
        80,
        165
      ],
      "raid-pass": [
        70,
        360
      ],
      "mid-relay": [
        490,
        235
      ],
      "lower-root": [
        930,
        20
      ],
      "dark-gate": [
        920,
        265
      ],
      "dark-beacon": [
        930,
        500
      ],
      "copper-rootlink": [
        70,
        735
      ],
      "copper-beacon": [
        325,
        550
      ],
      "shared-lens": [
        570,
        515
      ],
      "rival-home": [
        90,
        970
      ],
      "rival-shield": [
        550,
        770
      ],
      "rival-reserve": [
        925,
        765
      ],
      "rival-root": [
        925,
        975
      ]
    },
    "landscape": {
      "home": [
        20,
        490
      ],
      "raid-forge": [
        165,
        80
      ],
      "raid-pass": [
        360,
        70
      ],
      "mid-relay": [
        235,
        490
      ],
      "lower-root": [
        20,
        930
      ],
      "dark-gate": [
        265,
        920
      ],
      "dark-beacon": [
        500,
        930
      ],
      "copper-rootlink": [
        735,
        70
      ],
      "copper-beacon": [
        550,
        325
      ],
      "shared-lens": [
        515,
        570
      ],
      "rival-home": [
        970,
        90
      ],
      "rival-shield": [
        770,
        550
      ],
      "rival-reserve": [
        765,
        925
      ],
      "rival-root": [
        975,
        925
      ]
    }
  }
};
export const metadata={
  "trial-refraction-broken-light": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "You begin owning unsupplied Dark Beacon; reconnect via lower neutral Dark Gate or capture Shared Lens from the connected middle. The enemy Copper Beacon is supplied exclusively through Copper Rootlink. Raid the timed upper pass to capture Rootlink and cause a real cut of still-rival-owned Beacon. Earn new Shared Lens score after that cut. Cut-first raid risks your existing beacon; reconnect-first spends early reserve before offensive raid. Same real circuit remains live."
  }
};
export const labels={
  "trial-refraction-broken-light": {
    "home": "Home",
    "raid-forge": "Raid Forge",
    "raid-pass": "Raid Pass",
    "mid-relay": "Mid Relay",
    "lower-root": "Lower Root",
    "dark-gate": "Dark Gate",
    "dark-beacon": "Dark Beacon",
    "copper-rootlink": "Copper Rootlink",
    "copper-beacon": "Copper Beacon",
    "shared-lens": "Shared Lens",
    "rival-home": "Rival Home",
    "rival-shield": "Rival Shield",
    "rival-reserve": "Rival Reserve",
    "rival-root": "Rival Root"
  }
};
export const configs={
  "trial-refraction-broken-light": {
    "seed": 21000,
    "doctrines": {
      "teal": "basic",
      "copper": "echo-root"
    },
    "ai": {
      "copper": {
        "policy": "expansion"
      }
    }
  }
};
