// Exact two authored trial maps. Rules from existing interpreter.
export const maps=[
  {
    "id": "trial-quench-pressure-switch",
    "title": "Pressure Switch",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "core",
        "type": "core",
        "x": 15,
        "y": 490,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "flare-forge",
        "type": "forge",
        "x": 180,
        "y": 90,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "coolant-depot",
        "type": "vault",
        "x": 180,
        "y": 925,
        "owner": "teal",
        "units": 22
      },
      {
        "id": "coolant-core",
        "type": "core",
        "x": 20,
        "y": 930,
        "owner": "teal",
        "units": 16
      },
      {
        "id": "middle",
        "type": "bastion",
        "x": 275,
        "y": 490,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "flare-relay",
        "type": "relay",
        "x": 485,
        "y": 100,
        "owner": null,
        "units": 16
      },
      {
        "id": "quench-ledger",
        "type": "relay",
        "x": 495,
        "y": 500,
        "owner": null,
        "units": 21
      },
      {
        "id": "coolant-relay",
        "type": "relay",
        "x": 510,
        "y": 900,
        "owner": null,
        "units": 19
      },
      {
        "id": "rival-core",
        "type": "core",
        "x": 970,
        "y": 110,
        "owner": "copper",
        "units": 28
      },
      {
        "id": "rival-wall",
        "type": "bastion",
        "x": 730,
        "y": 95,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "rival-switch",
        "type": "relay",
        "x": 745,
        "y": 485,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 760,
        "y": 925,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "rival-lower-root",
        "type": "core",
        "x": 960,
        "y": 930,
        "owner": "copper",
        "units": 9
      }
    ],
    "edges": [
      {
        "id": "core-flare-forge",
        "from": "core",
        "to": "flare-forge",
        "ticks": 75
      },
      {
        "id": "core-middle",
        "from": "core",
        "to": "middle",
        "ticks": 70
      },
      {
        "id": "coolant-core-coolant-depot",
        "from": "coolant-core",
        "to": "coolant-depot",
        "ticks": 68
      },
      {
        "id": "flare-forge-flare-relay",
        "from": "flare-forge",
        "to": "flare-relay",
        "ticks": 116,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "coolant-depot-coolant-relay",
        "from": "coolant-depot",
        "to": "coolant-relay",
        "ticks": 125,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 200,
          "fastTicks": 45
        }
      },
      {
        "id": "middle-quench-ledger",
        "from": "middle",
        "to": "quench-ledger",
        "ticks": 81
      },
      {
        "id": "flare-forge-middle",
        "from": "flare-forge",
        "to": "middle",
        "ticks": 84
      },
      {
        "id": "coolant-depot-middle",
        "from": "middle",
        "to": "coolant-depot",
        "ticks": 87
      },
      {
        "id": "rival-core-rival-wall",
        "from": "rival-core",
        "to": "rival-wall",
        "ticks": 70
      },
      {
        "id": "flare-relay-rival-wall",
        "from": "rival-wall",
        "to": "flare-relay",
        "ticks": 82
      },
      {
        "id": "rival-switch-rival-wall",
        "from": "rival-wall",
        "to": "rival-switch",
        "ticks": 86
      },
      {
        "id": "quench-ledger-rival-switch",
        "from": "rival-switch",
        "to": "quench-ledger",
        "ticks": 76
      },
      {
        "id": "rival-forge-rival-lower-root",
        "from": "rival-lower-root",
        "to": "rival-forge",
        "ticks": 73
      },
      {
        "id": "coolant-relay-rival-forge",
        "from": "rival-forge",
        "to": "coolant-relay",
        "ticks": 85
      },
      {
        "id": "rival-forge-rival-switch",
        "from": "rival-forge",
        "to": "rival-switch",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "flare-relay",
        "quench-ledger",
        "coolant-relay"
      ],
      "scoreGoal": 150,
      "periodTicks": 20
    }
  },
  {
    "id": "trial-rivets-anvil-watch",
    "title": "Anvil Watch",
    "player": "teal",
    "factions": [
      "teal",
      "copper"
    ],
    "nodes": [
      {
        "id": "upper-root",
        "type": "core",
        "x": 20,
        "y": 100,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "upper-relay",
        "type": "relay",
        "x": 210,
        "y": 70,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "staging-wall",
        "type": "bastion",
        "x": 135,
        "y": 500,
        "owner": "teal",
        "units": 8
      },
      {
        "id": "lower-root",
        "type": "core",
        "x": 20,
        "y": 930,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "reserve-vault",
        "type": "vault",
        "x": 205,
        "y": 925,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "anvil-forge",
        "type": "forge",
        "x": 490,
        "y": 100,
        "owner": null,
        "units": 28
      },
      {
        "id": "switch",
        "type": "relay",
        "x": 490,
        "y": 490,
        "owner": null,
        "units": 20
      },
      {
        "id": "watch-bastion",
        "type": "bastion",
        "x": 515,
        "y": 925,
        "owner": null,
        "units": 32
      },
      {
        "id": "rival-core",
        "type": "core",
        "x": 960,
        "y": 490,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "rival-guard",
        "type": "bastion",
        "x": 745,
        "y": 100,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-middle",
        "type": "relay",
        "x": 755,
        "y": 495,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 765,
        "y": 900,
        "owner": "copper",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "upper-relay-upper-root",
        "from": "upper-root",
        "to": "upper-relay",
        "ticks": 72
      },
      {
        "id": "staging-wall-upper-root",
        "from": "upper-root",
        "to": "staging-wall",
        "ticks": 87
      },
      {
        "id": "lower-root-reserve-vault",
        "from": "lower-root",
        "to": "reserve-vault",
        "ticks": 65
      },
      {
        "id": "lower-root-staging-wall",
        "from": "lower-root",
        "to": "staging-wall",
        "ticks": 90
      },
      {
        "id": "anvil-forge-upper-relay",
        "from": "upper-relay",
        "to": "anvil-forge",
        "ticks": 94,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "reserve-vault-watch-bastion",
        "from": "reserve-vault",
        "to": "watch-bastion",
        "ticks": 94
      },
      {
        "id": "staging-wall-switch",
        "from": "staging-wall",
        "to": "switch",
        "ticks": 88
      },
      {
        "id": "anvil-forge-switch",
        "from": "switch",
        "to": "anvil-forge",
        "ticks": 93
      },
      {
        "id": "switch-watch-bastion",
        "from": "switch",
        "to": "watch-bastion",
        "ticks": 94
      },
      {
        "id": "rival-core-rival-guard",
        "from": "rival-core",
        "to": "rival-guard",
        "ticks": 81
      },
      {
        "id": "rival-core-rival-middle",
        "from": "rival-core",
        "to": "rival-middle",
        "ticks": 60
      },
      {
        "id": "rival-core-rival-forge",
        "from": "rival-core",
        "to": "rival-forge",
        "ticks": 83
      },
      {
        "id": "anvil-forge-rival-guard",
        "from": "rival-guard",
        "to": "anvil-forge",
        "ticks": 85
      },
      {
        "id": "rival-middle-switch",
        "from": "rival-middle",
        "to": "switch",
        "ticks": 76
      },
      {
        "id": "rival-forge-watch-bastion",
        "from": "rival-forge",
        "to": "watch-bastion",
        "ticks": 84
      },
      {
        "id": "rival-guard-rival-middle",
        "from": "rival-guard",
        "to": "rival-middle",
        "ticks": 84
      },
      {
        "id": "rival-forge-rival-middle",
        "from": "rival-middle",
        "to": "rival-forge",
        "ticks": 84
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "anvil-forge",
        "watch-bastion"
      ],
      "ticks": 500
    }
  }
];
export const layouts={
  "trial-quench-pressure-switch": {
    "portrait": {
      "core": [
        490,
        15
      ],
      "flare-forge": [
        90,
        180
      ],
      "coolant-depot": [
        925,
        180
      ],
      "coolant-core": [
        930,
        20
      ],
      "middle": [
        490,
        275
      ],
      "flare-relay": [
        100,
        485
      ],
      "quench-ledger": [
        500,
        495
      ],
      "coolant-relay": [
        900,
        510
      ],
      "rival-core": [
        110,
        970
      ],
      "rival-wall": [
        95,
        730
      ],
      "rival-switch": [
        485,
        745
      ],
      "rival-forge": [
        925,
        760
      ],
      "rival-lower-root": [
        930,
        960
      ]
    },
    "landscape": {
      "core": [
        15,
        490
      ],
      "flare-forge": [
        180,
        90
      ],
      "coolant-depot": [
        180,
        925
      ],
      "coolant-core": [
        20,
        930
      ],
      "middle": [
        275,
        490
      ],
      "flare-relay": [
        485,
        100
      ],
      "quench-ledger": [
        495,
        500
      ],
      "coolant-relay": [
        510,
        900
      ],
      "rival-core": [
        970,
        110
      ],
      "rival-wall": [
        730,
        95
      ],
      "rival-switch": [
        745,
        485
      ],
      "rival-forge": [
        760,
        925
      ],
      "rival-lower-root": [
        960,
        930
      ]
    }
  },
  "trial-rivets-anvil-watch": {
    "portrait": {
      "upper-root": [
        100,
        20
      ],
      "upper-relay": [
        70,
        210
      ],
      "staging-wall": [
        500,
        135
      ],
      "lower-root": [
        930,
        20
      ],
      "reserve-vault": [
        925,
        205
      ],
      "anvil-forge": [
        100,
        490
      ],
      "switch": [
        490,
        490
      ],
      "watch-bastion": [
        925,
        515
      ],
      "rival-core": [
        490,
        960
      ],
      "rival-guard": [
        100,
        745
      ],
      "rival-middle": [
        495,
        755
      ],
      "rival-forge": [
        900,
        765
      ]
    },
    "landscape": {
      "upper-root": [
        20,
        100
      ],
      "upper-relay": [
        210,
        70
      ],
      "staging-wall": [
        135,
        500
      ],
      "lower-root": [
        20,
        930
      ],
      "reserve-vault": [
        205,
        925
      ],
      "anvil-forge": [
        490,
        100
      ],
      "switch": [
        490,
        490
      ],
      "watch-bastion": [
        515,
        925
      ],
      "rival-core": [
        960,
        490
      ],
      "rival-guard": [
        745,
        100
      ],
      "rival-middle": [
        755,
        495
      ],
      "rival-forge": [
        765,
        900
      ]
    }
  }
};
export const metadata={
  "trial-quench-pressure-switch": {
    "rivalDoctrines": {
      "copper": "expansion"
    },
    "note": "Choose the upper Flare Forge express or the lower Coolant Depot timed passage. Real fast-window capture of the named Relay followed by supplied scoring there and at separate Quench Ledger. The upper approach is vulnerable to nearby rival Bastion; the lower has its own Core and Depot reserve but a different phase. Your central Bastion begins occupied, allowing a real independent Ledger contest during route staging. Lower timing window begins sooner and its dedicated reserve is stronger, compensating for the opposing Forge production pressure."
  },
  "trial-rivets-anvil-watch": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Take exposed upper Anvil Forge and sheltered lower Watch Bastion simultaneously; keep both supplied and retain an owned connected reserve Vault. Upper direct fast window and central switch provide genuinely different arrival routes, lower root can remain secure while fighting central approach."
  }
};
export const labels={
  "trial-quench-pressure-switch": {
    "core": "Core",
    "flare-forge": "Flare Forge",
    "coolant-depot": "Coolant Depot",
    "coolant-core": "Coolant Core",
    "middle": "Middle",
    "flare-relay": "Flare Relay",
    "quench-ledger": "Quench Ledger",
    "coolant-relay": "Coolant Relay",
    "rival-core": "Rival Core",
    "rival-wall": "Rival Wall",
    "rival-switch": "Rival Switch",
    "rival-forge": "Rival Forge",
    "rival-lower-root": "Rival Lower Root"
  },
  "trial-rivets-anvil-watch": {
    "upper-root": "Upper Root",
    "upper-relay": "Upper Relay",
    "staging-wall": "Staging Wall",
    "lower-root": "Lower Root",
    "reserve-vault": "Reserve Vault",
    "anvil-forge": "Anvil Forge",
    "switch": "Switch",
    "watch-bastion": "Watch Bastion",
    "rival-core": "Rival Core",
    "rival-guard": "Rival Guard",
    "rival-middle": "Rival Middle",
    "rival-forge": "Rival Forge"
  }
};
export const configs={
  "trial-quench-pressure-switch": {
    "seed": 1,
    "doctrines": {
      "teal": "basic",
      "copper": "expansion"
    },
    "ai": {
      "copper": {
        "policy": "expansion"
      }
    }
  },
  "trial-rivets-anvil-watch": {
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
  }
};
