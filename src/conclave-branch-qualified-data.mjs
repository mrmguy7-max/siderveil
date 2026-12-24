// Authored exact branch pilot, no executable meta progression.
export const maps=[
  {
    "id": "conclave-signal-opening",
    "title": "The Signal Gate",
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
        "y": 500,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "signal-forge",
        "type": "forge",
        "x": 180,
        "y": 90,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "middle-guard",
        "type": "bastion",
        "x": 190,
        "y": 500,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "supply-root",
        "type": "core",
        "x": 30,
        "y": 935,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "supply-relay",
        "type": "relay",
        "x": 205,
        "y": 915,
        "owner": null,
        "units": 14
      },
      {
        "id": "signal-crown",
        "type": "relay",
        "x": 490,
        "y": 100,
        "owner": null,
        "units": 24
      },
      {
        "id": "crossing",
        "type": "bastion",
        "x": 490,
        "y": 500,
        "owner": null,
        "units": 20
      },
      {
        "id": "lower-crown",
        "type": "relay",
        "x": 510,
        "y": 920,
        "owner": null,
        "units": 25
      },
      {
        "id": "rival-home",
        "type": "core",
        "x": 970,
        "y": 80,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-signal",
        "type": "bastion",
        "x": 750,
        "y": 95,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-bridge",
        "type": "relay",
        "x": 755,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-lower",
        "type": "forge",
        "x": 775,
        "y": 915,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 970,
        "y": 930,
        "owner": "copper",
        "units": 9
      }
    ],
    "edges": [
      {
        "id": "home-signal-forge",
        "from": "home",
        "to": "signal-forge",
        "ticks": 80
      },
      {
        "id": "home-middle-guard",
        "from": "home",
        "to": "middle-guard",
        "ticks": 68
      },
      {
        "id": "supply-relay-supply-root",
        "from": "supply-root",
        "to": "supply-relay",
        "ticks": 72
      },
      {
        "id": "signal-crown-signal-forge",
        "from": "signal-forge",
        "to": "signal-crown",
        "ticks": 100,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 46
        }
      },
      {
        "id": "crossing-middle-guard",
        "from": "middle-guard",
        "to": "crossing",
        "ticks": 83
      },
      {
        "id": "lower-crown-supply-relay",
        "from": "supply-relay",
        "to": "lower-crown",
        "ticks": 86
      },
      {
        "id": "middle-guard-signal-forge",
        "from": "signal-forge",
        "to": "middle-guard",
        "ticks": 84
      },
      {
        "id": "middle-guard-supply-relay",
        "from": "middle-guard",
        "to": "supply-relay",
        "ticks": 88
      },
      {
        "id": "rival-home-rival-signal",
        "from": "rival-home",
        "to": "rival-signal",
        "ticks": 70
      },
      {
        "id": "rival-signal-signal-crown",
        "from": "rival-signal",
        "to": "signal-crown",
        "ticks": 82
      },
      {
        "id": "rival-bridge-rival-signal",
        "from": "rival-signal",
        "to": "rival-bridge",
        "ticks": 90
      },
      {
        "id": "crossing-rival-bridge",
        "from": "rival-bridge",
        "to": "crossing",
        "ticks": 76
      },
      {
        "id": "lower-crown-rival-lower",
        "from": "rival-lower",
        "to": "lower-crown",
        "ticks": 84
      },
      {
        "id": "rival-lower-rival-root",
        "from": "rival-root",
        "to": "rival-lower",
        "ticks": 67
      },
      {
        "id": "rival-bridge-rival-lower",
        "from": "rival-bridge",
        "to": "rival-lower",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "signal-crown",
        "lower-crown"
      ],
      "scoreGoal": 110,
      "periodTicks": 20
    }
  },
  {
    "id": "conclave-supply-opening",
    "title": "The Supply Cache",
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
        "y": 80,
        "owner": "teal",
        "units": 29
      },
      {
        "id": "forge",
        "type": "forge",
        "x": 190,
        "y": 75,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "lower-root",
        "type": "core",
        "x": 25,
        "y": 930,
        "owner": "teal",
        "units": 11
      },
      {
        "id": "lower-depot",
        "type": "vault",
        "x": 205,
        "y": 915,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "center",
        "type": "relay",
        "x": 185,
        "y": 490,
        "owner": null,
        "units": 15
      },
      {
        "id": "cache-north",
        "type": "vault",
        "x": 495,
        "y": 95,
        "owner": null,
        "units": 35
      },
      {
        "id": "wall",
        "type": "bastion",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 26
      },
      {
        "id": "cache-south",
        "type": "vault",
        "x": 510,
        "y": 920,
        "owner": null,
        "units": 37
      },
      {
        "id": "rival-home",
        "type": "core",
        "x": 970,
        "y": 500,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "rival-upper",
        "type": "relay",
        "x": 745,
        "y": 85,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "rival-wall",
        "type": "bastion",
        "x": 755,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-depot",
        "type": "vault",
        "x": 755,
        "y": 920,
        "owner": "copper",
        "units": 10
      }
    ],
    "edges": [
      {
        "id": "forge-home",
        "from": "home",
        "to": "forge",
        "ticks": 66
      },
      {
        "id": "center-home",
        "from": "home",
        "to": "center",
        "ticks": 88
      },
      {
        "id": "lower-depot-lower-root",
        "from": "lower-root",
        "to": "lower-depot",
        "ticks": 68
      },
      {
        "id": "cache-north-forge",
        "from": "forge",
        "to": "cache-north",
        "ticks": 96,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 43
        }
      },
      {
        "id": "center-wall",
        "from": "center",
        "to": "wall",
        "ticks": 90
      },
      {
        "id": "cache-south-lower-depot",
        "from": "lower-depot",
        "to": "cache-south",
        "ticks": 99,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 45
        }
      },
      {
        "id": "center-lower-depot",
        "from": "center",
        "to": "lower-depot",
        "ticks": 83
      },
      {
        "id": "rival-home-rival-upper",
        "from": "rival-home",
        "to": "rival-upper",
        "ticks": 85
      },
      {
        "id": "rival-home-rival-wall",
        "from": "rival-home",
        "to": "rival-wall",
        "ticks": 65
      },
      {
        "id": "rival-depot-rival-home",
        "from": "rival-home",
        "to": "rival-depot",
        "ticks": 83
      },
      {
        "id": "cache-north-rival-upper",
        "from": "rival-upper",
        "to": "cache-north",
        "ticks": 84
      },
      {
        "id": "rival-wall-wall",
        "from": "rival-wall",
        "to": "wall",
        "ticks": 78
      },
      {
        "id": "cache-south-rival-depot",
        "from": "rival-depot",
        "to": "cache-south",
        "ticks": 86
      },
      {
        "id": "rival-upper-rival-wall",
        "from": "rival-wall",
        "to": "rival-upper",
        "ticks": 83
      },
      {
        "id": "rival-depot-rival-wall",
        "from": "rival-wall",
        "to": "rival-depot",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "commit",
      "sites": [
        "cache-north",
        "cache-south"
      ],
      "scoreGoal": 90,
      "minGarrison": 12,
      "siteGoals": {
        "cache-north": 43,
        "cache-south": 47
      }
    }
  },
  {
    "id": "conclave-signal-counterthrust",
    "title": "The Lower Counterthrust",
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
        "y": 70,
        "owner": "teal",
        "units": 30
      },
      {
        "id": "upper-gate",
        "type": "relay",
        "x": 190,
        "y": 85,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "lower-root",
        "type": "core",
        "x": 25,
        "y": 930,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "south-forge",
        "type": "forge",
        "x": 195,
        "y": 920,
        "owner": null,
        "units": 12
      },
      {
        "id": "mid-vault",
        "type": "vault",
        "x": 190,
        "y": 500,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "northern-lock",
        "type": "bastion",
        "x": 510,
        "y": 100,
        "owner": null,
        "units": 28
      },
      {
        "id": "middle",
        "type": "relay",
        "x": 500,
        "y": 500,
        "owner": null,
        "units": 22
      },
      {
        "id": "southern-lock",
        "type": "bastion",
        "x": 515,
        "y": 920,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-home",
        "type": "core",
        "x": 975,
        "y": 920,
        "owner": "copper",
        "units": 32
      },
      {
        "id": "rival-upper-root",
        "type": "core",
        "x": 975,
        "y": 70,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "rival-upper",
        "type": "forge",
        "x": 745,
        "y": 80,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-mid",
        "type": "relay",
        "x": 755,
        "y": 500,
        "owner": "copper",
        "units": 11
      },
      {
        "id": "rival-south",
        "type": "bastion",
        "x": 745,
        "y": 920,
        "owner": "copper",
        "units": 13
      }
    ],
    "edges": [
      {
        "id": "home-upper-gate",
        "from": "home",
        "to": "upper-gate",
        "ticks": 70
      },
      {
        "id": "home-mid-vault",
        "from": "home",
        "to": "mid-vault",
        "ticks": 86
      },
      {
        "id": "lower-root-south-forge",
        "from": "lower-root",
        "to": "south-forge",
        "ticks": 68
      },
      {
        "id": "northern-lock-upper-gate",
        "from": "upper-gate",
        "to": "northern-lock",
        "ticks": 95,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 43
        }
      },
      {
        "id": "mid-vault-middle",
        "from": "mid-vault",
        "to": "middle",
        "ticks": 86
      },
      {
        "id": "south-forge-southern-lock",
        "from": "south-forge",
        "to": "southern-lock",
        "ticks": 88
      },
      {
        "id": "mid-vault-south-forge",
        "from": "mid-vault",
        "to": "south-forge",
        "ticks": 88
      },
      {
        "id": "rival-home-rival-south",
        "from": "rival-home",
        "to": "rival-south",
        "ticks": 67
      },
      {
        "id": "rival-upper-rival-upper-root",
        "from": "rival-upper-root",
        "to": "rival-upper",
        "ticks": 66
      },
      {
        "id": "northern-lock-rival-upper",
        "from": "rival-upper",
        "to": "northern-lock",
        "ticks": 86
      },
      {
        "id": "middle-rival-mid",
        "from": "rival-mid",
        "to": "middle",
        "ticks": 82
      },
      {
        "id": "rival-south-southern-lock",
        "from": "rival-south",
        "to": "southern-lock",
        "ticks": 80
      },
      {
        "id": "rival-mid-rival-upper",
        "from": "rival-upper",
        "to": "rival-mid",
        "ticks": 83
      },
      {
        "id": "rival-mid-rival-south",
        "from": "rival-mid",
        "to": "rival-south",
        "ticks": 84
      },
      {
        "id": "middle-northern-lock",
        "from": "middle",
        "to": "northern-lock",
        "ticks": 97
      },
      {
        "id": "middle-southern-lock",
        "from": "middle",
        "to": "southern-lock",
        "ticks": 95
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "northern-lock",
        "southern-lock"
      ],
      "ticks": 500
    }
  },
  {
    "id": "conclave-supply-redoubt",
    "title": "The Signal Redoubt",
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
        "units": 30
      },
      {
        "id": "upper-root",
        "type": "core",
        "x": 35,
        "y": 80,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "upper-wall",
        "type": "bastion",
        "x": 205,
        "y": 90,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "lower-store",
        "type": "vault",
        "x": 190,
        "y": 925,
        "owner": "teal",
        "units": 18
      },
      {
        "id": "mid-forge",
        "type": "forge",
        "x": 190,
        "y": 495,
        "owner": "teal",
        "units": 14
      },
      {
        "id": "signal-mark",
        "type": "relay",
        "x": 500,
        "y": 100,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "center-mark",
        "type": "relay",
        "x": 510,
        "y": 500,
        "owner": null,
        "units": 23
      },
      {
        "id": "lower-mark",
        "type": "relay",
        "x": 505,
        "y": 920,
        "owner": "teal",
        "units": 12
      },
      {
        "id": "rival",
        "type": "core",
        "x": 970,
        "y": 80,
        "owner": "copper",
        "units": 31
      },
      {
        "id": "rival-gate",
        "type": "bastion",
        "x": 755,
        "y": 95,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-forge",
        "type": "forge",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-root",
        "type": "core",
        "x": 970,
        "y": 925,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "rival-vault",
        "type": "vault",
        "x": 760,
        "y": 920,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "home-mid-forge",
        "from": "home",
        "to": "mid-forge",
        "ticks": 70
      },
      {
        "id": "home-lower-store",
        "from": "home",
        "to": "lower-store",
        "ticks": 82
      },
      {
        "id": "upper-root-upper-wall",
        "from": "upper-root",
        "to": "upper-wall",
        "ticks": 69
      },
      {
        "id": "signal-mark-upper-wall",
        "from": "upper-wall",
        "to": "signal-mark",
        "ticks": 84
      },
      {
        "id": "center-mark-mid-forge",
        "from": "mid-forge",
        "to": "center-mark",
        "ticks": 85
      },
      {
        "id": "lower-mark-lower-store",
        "from": "lower-store",
        "to": "lower-mark",
        "ticks": 97,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 120,
          "fastTicks": 46
        }
      },
      {
        "id": "lower-store-mid-forge",
        "from": "mid-forge",
        "to": "lower-store",
        "ticks": 82
      },
      {
        "id": "mid-forge-upper-wall",
        "from": "mid-forge",
        "to": "upper-wall",
        "ticks": 83
      },
      {
        "id": "rival-rival-gate",
        "from": "rival",
        "to": "rival-gate",
        "ticks": 66
      },
      {
        "id": "rival-gate-signal-mark",
        "from": "rival-gate",
        "to": "signal-mark",
        "ticks": 77
      },
      {
        "id": "center-mark-rival-forge",
        "from": "rival-forge",
        "to": "center-mark",
        "ticks": 85
      },
      {
        "id": "rival-root-rival-vault",
        "from": "rival-root",
        "to": "rival-vault",
        "ticks": 69
      },
      {
        "id": "lower-mark-rival-vault",
        "from": "rival-vault",
        "to": "lower-mark",
        "ticks": 83
      },
      {
        "id": "rival-forge-rival-gate",
        "from": "rival-gate",
        "to": "rival-forge",
        "ticks": 84
      },
      {
        "id": "rival-forge-rival-vault",
        "from": "rival-forge",
        "to": "rival-vault",
        "ticks": 85
      }
    ],
    "objective": {
      "kind": "circuit",
      "nodes": [
        "signal-mark",
        "lower-mark"
      ],
      "scoreGoal": 125,
      "periodTicks": 20
    }
  },
  {
    "id": "conclave-capstone-signal",
    "title": "Conclave Citadel: Signal Entry",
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
        "y": 80,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "ridge-forge",
        "type": "forge",
        "x": 190,
        "y": 75,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "upper-relay",
        "type": "relay",
        "x": 330,
        "y": 90,
        "owner": null,
        "units": 16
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
        "x": 190,
        "y": 920,
        "owner": null,
        "units": 12
      },
      {
        "id": "lower-relay",
        "type": "relay",
        "x": 345,
        "y": 920,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "switch",
        "type": "bastion",
        "x": 205,
        "y": 495,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "crown",
        "type": "bastion",
        "x": 515,
        "y": 100,
        "owner": null,
        "units": 33
      },
      {
        "id": "balance",
        "type": "bastion",
        "x": 515,
        "y": 900,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "center",
        "type": "relay",
        "x": 515,
        "y": 500,
        "owner": null,
        "units": 23
      },
      {
        "id": "rival-upper",
        "type": "core",
        "x": 970,
        "y": 80,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-ridge",
        "type": "bastion",
        "x": 760,
        "y": 95,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-center",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-lower",
        "type": "core",
        "x": 975,
        "y": 930,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-store",
        "type": "vault",
        "x": 760,
        "y": 920,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "home-ridge-forge",
        "from": "home",
        "to": "ridge-forge",
        "ticks": 68
      },
      {
        "id": "ridge-forge-upper-relay",
        "from": "ridge-forge",
        "to": "upper-relay",
        "ticks": 75
      },
      {
        "id": "home-switch",
        "from": "home",
        "to": "switch",
        "ticks": 88
      },
      {
        "id": "center-switch",
        "from": "switch",
        "to": "center",
        "ticks": 87
      },
      {
        "id": "depot-lower-root",
        "from": "lower-root",
        "to": "depot",
        "ticks": 66
      },
      {
        "id": "depot-lower-relay",
        "from": "depot",
        "to": "lower-relay",
        "ticks": 72
      },
      {
        "id": "balance-lower-relay",
        "from": "lower-relay",
        "to": "balance",
        "ticks": 90
      },
      {
        "id": "depot-switch",
        "from": "switch",
        "to": "depot",
        "ticks": 85
      },
      {
        "id": "center-upper-relay",
        "from": "center",
        "to": "upper-relay",
        "ticks": 92
      },
      {
        "id": "center-crown",
        "from": "center",
        "to": "crown",
        "ticks": 94
      },
      {
        "id": "balance-center",
        "from": "center",
        "to": "balance",
        "ticks": 94
      },
      {
        "id": "rival-ridge-rival-upper",
        "from": "rival-upper",
        "to": "rival-ridge",
        "ticks": 66
      },
      {
        "id": "crown-rival-ridge",
        "from": "rival-ridge",
        "to": "crown",
        "ticks": 82
      },
      {
        "id": "rival-center-rival-ridge",
        "from": "rival-ridge",
        "to": "rival-center",
        "ticks": 85
      },
      {
        "id": "center-rival-center",
        "from": "rival-center",
        "to": "center",
        "ticks": 76
      },
      {
        "id": "rival-center-rival-store",
        "from": "rival-center",
        "to": "rival-store",
        "ticks": 85
      },
      {
        "id": "rival-lower-rival-store",
        "from": "rival-lower",
        "to": "rival-store",
        "ticks": 67
      },
      {
        "id": "balance-rival-store",
        "from": "rival-store",
        "to": "balance",
        "ticks": 82
      },
      {
        "id": "crown-upper-relay",
        "from": "upper-relay",
        "to": "crown",
        "ticks": 76,
        "window": {
          "period": 240,
          "fastDuration": 80,
          "offset": 0,
          "fastTicks": 42
        }
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown",
        "balance"
      ],
      "ticks": 600
    }
  },
  {
    "id": "conclave-capstone-supply",
    "title": "Conclave Citadel: Supply Entry",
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
        "y": 80,
        "owner": "teal",
        "units": 24
      },
      {
        "id": "ridge-forge",
        "type": "forge",
        "x": 190,
        "y": 75,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "upper-relay",
        "type": "relay",
        "x": 330,
        "y": 90,
        "owner": "copper",
        "units": 9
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
        "x": 190,
        "y": 920,
        "owner": "teal",
        "units": 7
      },
      {
        "id": "lower-relay",
        "type": "relay",
        "x": 345,
        "y": 920,
        "owner": null,
        "units": 16
      },
      {
        "id": "switch",
        "type": "bastion",
        "x": 205,
        "y": 495,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "crown",
        "type": "bastion",
        "x": 515,
        "y": 100,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "balance",
        "type": "bastion",
        "x": 515,
        "y": 900,
        "owner": null,
        "units": 34
      },
      {
        "id": "center",
        "type": "relay",
        "x": 515,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-upper",
        "type": "core",
        "x": 970,
        "y": 80,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-ridge",
        "type": "bastion",
        "x": 760,
        "y": 95,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-center",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-lower",
        "type": "core",
        "x": 975,
        "y": 930,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-store",
        "type": "vault",
        "x": 760,
        "y": 920,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "home-ridge-forge",
        "from": "home",
        "to": "ridge-forge",
        "ticks": 68
      },
      {
        "id": "ridge-forge-upper-relay",
        "from": "ridge-forge",
        "to": "upper-relay",
        "ticks": 75
      },
      {
        "id": "home-switch",
        "from": "home",
        "to": "switch",
        "ticks": 88
      },
      {
        "id": "center-switch",
        "from": "switch",
        "to": "center",
        "ticks": 87
      },
      {
        "id": "depot-lower-root",
        "from": "lower-root",
        "to": "depot",
        "ticks": 66
      },
      {
        "id": "depot-lower-relay",
        "from": "depot",
        "to": "lower-relay",
        "ticks": 72
      },
      {
        "id": "balance-lower-relay",
        "from": "lower-relay",
        "to": "balance",
        "ticks": 90
      },
      {
        "id": "depot-switch",
        "from": "switch",
        "to": "depot",
        "ticks": 85
      },
      {
        "id": "center-upper-relay",
        "from": "center",
        "to": "upper-relay",
        "ticks": 92
      },
      {
        "id": "center-crown",
        "from": "center",
        "to": "crown",
        "ticks": 94
      },
      {
        "id": "balance-center",
        "from": "center",
        "to": "balance",
        "ticks": 94
      },
      {
        "id": "rival-ridge-rival-upper",
        "from": "rival-upper",
        "to": "rival-ridge",
        "ticks": 66
      },
      {
        "id": "crown-rival-ridge",
        "from": "rival-ridge",
        "to": "crown",
        "ticks": 82
      },
      {
        "id": "rival-center-rival-ridge",
        "from": "rival-ridge",
        "to": "rival-center",
        "ticks": 85
      },
      {
        "id": "center-rival-center",
        "from": "rival-center",
        "to": "center",
        "ticks": 76
      },
      {
        "id": "rival-center-rival-store",
        "from": "rival-center",
        "to": "rival-store",
        "ticks": 85
      },
      {
        "id": "rival-lower-rival-store",
        "from": "rival-lower",
        "to": "rival-store",
        "ticks": 67
      },
      {
        "id": "balance-rival-store",
        "from": "rival-store",
        "to": "balance",
        "ticks": 82
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown",
        "balance"
      ],
      "ticks": 600
    }
  },
  {
    "id": "conclave-neutral-signal",
    "title": "Conclave Citadel: Neutral Signal Entry",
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
        "y": 80,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "ridge-forge",
        "type": "forge",
        "x": 190,
        "y": 75,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "upper-relay",
        "type": "relay",
        "x": 330,
        "y": 90,
        "owner": null,
        "units": 16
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
        "x": 190,
        "y": 920,
        "owner": null,
        "units": 12
      },
      {
        "id": "lower-relay",
        "type": "relay",
        "x": 345,
        "y": 920,
        "owner": "copper",
        "units": 9
      },
      {
        "id": "switch",
        "type": "bastion",
        "x": 205,
        "y": 495,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "crown",
        "type": "bastion",
        "x": 515,
        "y": 100,
        "owner": null,
        "units": 33
      },
      {
        "id": "balance",
        "type": "bastion",
        "x": 515,
        "y": 900,
        "owner": "copper",
        "units": 14
      },
      {
        "id": "center",
        "type": "relay",
        "x": 515,
        "y": 500,
        "owner": null,
        "units": 23
      },
      {
        "id": "rival-upper",
        "type": "core",
        "x": 970,
        "y": 80,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-ridge",
        "type": "bastion",
        "x": 760,
        "y": 95,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-center",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-lower",
        "type": "core",
        "x": 975,
        "y": 930,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-store",
        "type": "vault",
        "x": 760,
        "y": 920,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "home-ridge-forge",
        "from": "home",
        "to": "ridge-forge",
        "ticks": 68
      },
      {
        "id": "ridge-forge-upper-relay",
        "from": "ridge-forge",
        "to": "upper-relay",
        "ticks": 75
      },
      {
        "id": "home-switch",
        "from": "home",
        "to": "switch",
        "ticks": 88
      },
      {
        "id": "center-switch",
        "from": "switch",
        "to": "center",
        "ticks": 87
      },
      {
        "id": "depot-lower-root",
        "from": "lower-root",
        "to": "depot",
        "ticks": 66
      },
      {
        "id": "depot-lower-relay",
        "from": "depot",
        "to": "lower-relay",
        "ticks": 72
      },
      {
        "id": "balance-lower-relay",
        "from": "lower-relay",
        "to": "balance",
        "ticks": 90
      },
      {
        "id": "depot-switch",
        "from": "switch",
        "to": "depot",
        "ticks": 85
      },
      {
        "id": "center-upper-relay",
        "from": "center",
        "to": "upper-relay",
        "ticks": 92
      },
      {
        "id": "center-crown",
        "from": "center",
        "to": "crown",
        "ticks": 94
      },
      {
        "id": "balance-center",
        "from": "center",
        "to": "balance",
        "ticks": 94
      },
      {
        "id": "rival-ridge-rival-upper",
        "from": "rival-upper",
        "to": "rival-ridge",
        "ticks": 66
      },
      {
        "id": "crown-rival-ridge",
        "from": "rival-ridge",
        "to": "crown",
        "ticks": 82
      },
      {
        "id": "rival-center-rival-ridge",
        "from": "rival-ridge",
        "to": "rival-center",
        "ticks": 85
      },
      {
        "id": "center-rival-center",
        "from": "rival-center",
        "to": "center",
        "ticks": 76
      },
      {
        "id": "rival-center-rival-store",
        "from": "rival-center",
        "to": "rival-store",
        "ticks": 85
      },
      {
        "id": "rival-lower-rival-store",
        "from": "rival-lower",
        "to": "rival-store",
        "ticks": 67
      },
      {
        "id": "balance-rival-store",
        "from": "rival-store",
        "to": "balance",
        "ticks": 82
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown",
        "balance"
      ],
      "ticks": 600
    }
  },
  {
    "id": "conclave-neutral-supply",
    "title": "Conclave Citadel: Neutral Supply Entry",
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
        "y": 80,
        "owner": "teal",
        "units": 31
      },
      {
        "id": "ridge-forge",
        "type": "forge",
        "x": 190,
        "y": 75,
        "owner": "teal",
        "units": 10
      },
      {
        "id": "upper-relay",
        "type": "relay",
        "x": 330,
        "y": 90,
        "owner": "copper",
        "units": 9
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
        "x": 190,
        "y": 920,
        "owner": null,
        "units": 12
      },
      {
        "id": "lower-relay",
        "type": "relay",
        "x": 345,
        "y": 920,
        "owner": null,
        "units": 16
      },
      {
        "id": "switch",
        "type": "bastion",
        "x": 205,
        "y": 495,
        "owner": "teal",
        "units": 9
      },
      {
        "id": "crown",
        "type": "bastion",
        "x": 515,
        "y": 100,
        "owner": "copper",
        "units": 13
      },
      {
        "id": "balance",
        "type": "bastion",
        "x": 515,
        "y": 900,
        "owner": null,
        "units": 34
      },
      {
        "id": "center",
        "type": "relay",
        "x": 515,
        "y": 500,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-upper",
        "type": "core",
        "x": 970,
        "y": 80,
        "owner": "copper",
        "units": 30
      },
      {
        "id": "rival-ridge",
        "type": "bastion",
        "x": 760,
        "y": 95,
        "owner": "copper",
        "units": 12
      },
      {
        "id": "rival-center",
        "type": "relay",
        "x": 760,
        "y": 500,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-lower",
        "type": "core",
        "x": 975,
        "y": 930,
        "owner": "copper",
        "units": 10
      },
      {
        "id": "rival-store",
        "type": "vault",
        "x": 760,
        "y": 920,
        "owner": "copper",
        "units": 11
      }
    ],
    "edges": [
      {
        "id": "home-ridge-forge",
        "from": "home",
        "to": "ridge-forge",
        "ticks": 68
      },
      {
        "id": "ridge-forge-upper-relay",
        "from": "ridge-forge",
        "to": "upper-relay",
        "ticks": 75
      },
      {
        "id": "home-switch",
        "from": "home",
        "to": "switch",
        "ticks": 88
      },
      {
        "id": "center-switch",
        "from": "switch",
        "to": "center",
        "ticks": 87
      },
      {
        "id": "depot-lower-root",
        "from": "lower-root",
        "to": "depot",
        "ticks": 66
      },
      {
        "id": "depot-lower-relay",
        "from": "depot",
        "to": "lower-relay",
        "ticks": 72
      },
      {
        "id": "balance-lower-relay",
        "from": "lower-relay",
        "to": "balance",
        "ticks": 90
      },
      {
        "id": "depot-switch",
        "from": "switch",
        "to": "depot",
        "ticks": 85
      },
      {
        "id": "center-upper-relay",
        "from": "center",
        "to": "upper-relay",
        "ticks": 92
      },
      {
        "id": "center-crown",
        "from": "center",
        "to": "crown",
        "ticks": 94
      },
      {
        "id": "balance-center",
        "from": "center",
        "to": "balance",
        "ticks": 94
      },
      {
        "id": "rival-ridge-rival-upper",
        "from": "rival-upper",
        "to": "rival-ridge",
        "ticks": 66
      },
      {
        "id": "crown-rival-ridge",
        "from": "rival-ridge",
        "to": "crown",
        "ticks": 82
      },
      {
        "id": "rival-center-rival-ridge",
        "from": "rival-ridge",
        "to": "rival-center",
        "ticks": 85
      },
      {
        "id": "center-rival-center",
        "from": "rival-center",
        "to": "center",
        "ticks": 76
      },
      {
        "id": "rival-center-rival-store",
        "from": "rival-center",
        "to": "rival-store",
        "ticks": 85
      },
      {
        "id": "rival-lower-rival-store",
        "from": "rival-lower",
        "to": "rival-store",
        "ticks": 67
      },
      {
        "id": "balance-rival-store",
        "from": "rival-store",
        "to": "balance",
        "ticks": 82
      }
    ],
    "objective": {
      "kind": "hold",
      "nodes": [
        "crown",
        "balance"
      ],
      "ticks": 600
    }
  }
];
export const layouts={
  "conclave-signal-opening": {
    "portrait": {
      "home": [
        500,
        20
      ],
      "signal-forge": [
        90,
        180
      ],
      "middle-guard": [
        500,
        190
      ],
      "supply-root": [
        935,
        30
      ],
      "supply-relay": [
        915,
        205
      ],
      "signal-crown": [
        100,
        490
      ],
      "crossing": [
        500,
        490
      ],
      "lower-crown": [
        920,
        510
      ],
      "rival-home": [
        80,
        970
      ],
      "rival-signal": [
        95,
        750
      ],
      "rival-bridge": [
        500,
        755
      ],
      "rival-lower": [
        915,
        775
      ],
      "rival-root": [
        930,
        970
      ]
    },
    "landscape": {
      "home": [
        20,
        500
      ],
      "signal-forge": [
        180,
        90
      ],
      "middle-guard": [
        190,
        500
      ],
      "supply-root": [
        30,
        935
      ],
      "supply-relay": [
        205,
        915
      ],
      "signal-crown": [
        490,
        100
      ],
      "crossing": [
        490,
        500
      ],
      "lower-crown": [
        510,
        920
      ],
      "rival-home": [
        970,
        80
      ],
      "rival-signal": [
        750,
        95
      ],
      "rival-bridge": [
        755,
        500
      ],
      "rival-lower": [
        775,
        915
      ],
      "rival-root": [
        970,
        930
      ]
    }
  },
  "conclave-supply-opening": {
    "portrait": {
      "home": [
        80,
        15
      ],
      "forge": [
        75,
        190
      ],
      "lower-root": [
        930,
        25
      ],
      "lower-depot": [
        915,
        205
      ],
      "center": [
        490,
        185
      ],
      "cache-north": [
        95,
        495
      ],
      "wall": [
        500,
        500
      ],
      "cache-south": [
        920,
        510
      ],
      "rival-home": [
        500,
        970
      ],
      "rival-upper": [
        85,
        745
      ],
      "rival-wall": [
        500,
        755
      ],
      "rival-depot": [
        920,
        755
      ]
    },
    "landscape": {
      "home": [
        15,
        80
      ],
      "forge": [
        190,
        75
      ],
      "lower-root": [
        25,
        930
      ],
      "lower-depot": [
        205,
        915
      ],
      "center": [
        185,
        490
      ],
      "cache-north": [
        495,
        95
      ],
      "wall": [
        500,
        500
      ],
      "cache-south": [
        510,
        920
      ],
      "rival-home": [
        970,
        500
      ],
      "rival-upper": [
        745,
        85
      ],
      "rival-wall": [
        755,
        500
      ],
      "rival-depot": [
        755,
        920
      ]
    }
  },
  "conclave-signal-counterthrust": {
    "portrait": {
      "home": [
        70,
        20
      ],
      "upper-gate": [
        85,
        190
      ],
      "lower-root": [
        930,
        25
      ],
      "south-forge": [
        920,
        195
      ],
      "mid-vault": [
        500,
        190
      ],
      "northern-lock": [
        100,
        510
      ],
      "middle": [
        500,
        500
      ],
      "southern-lock": [
        920,
        515
      ],
      "rival-home": [
        920,
        975
      ],
      "rival-upper-root": [
        70,
        975
      ],
      "rival-upper": [
        80,
        745
      ],
      "rival-mid": [
        500,
        755
      ],
      "rival-south": [
        920,
        745
      ]
    },
    "landscape": {
      "home": [
        20,
        70
      ],
      "upper-gate": [
        190,
        85
      ],
      "lower-root": [
        25,
        930
      ],
      "south-forge": [
        195,
        920
      ],
      "mid-vault": [
        190,
        500
      ],
      "northern-lock": [
        510,
        100
      ],
      "middle": [
        500,
        500
      ],
      "southern-lock": [
        515,
        920
      ],
      "rival-home": [
        975,
        920
      ],
      "rival-upper-root": [
        975,
        70
      ],
      "rival-upper": [
        745,
        80
      ],
      "rival-mid": [
        755,
        500
      ],
      "rival-south": [
        745,
        920
      ]
    }
  },
  "conclave-supply-redoubt": {
    "portrait": {
      "home": [
        490,
        20
      ],
      "upper-root": [
        80,
        35
      ],
      "upper-wall": [
        90,
        205
      ],
      "lower-store": [
        925,
        190
      ],
      "mid-forge": [
        495,
        190
      ],
      "signal-mark": [
        100,
        500
      ],
      "center-mark": [
        500,
        510
      ],
      "lower-mark": [
        920,
        505
      ],
      "rival": [
        80,
        970
      ],
      "rival-gate": [
        95,
        755
      ],
      "rival-forge": [
        500,
        760
      ],
      "rival-root": [
        925,
        970
      ],
      "rival-vault": [
        920,
        760
      ]
    },
    "landscape": {
      "home": [
        20,
        490
      ],
      "upper-root": [
        35,
        80
      ],
      "upper-wall": [
        205,
        90
      ],
      "lower-store": [
        190,
        925
      ],
      "mid-forge": [
        190,
        495
      ],
      "signal-mark": [
        500,
        100
      ],
      "center-mark": [
        510,
        500
      ],
      "lower-mark": [
        505,
        920
      ],
      "rival": [
        970,
        80
      ],
      "rival-gate": [
        755,
        95
      ],
      "rival-forge": [
        760,
        500
      ],
      "rival-root": [
        970,
        925
      ],
      "rival-vault": [
        760,
        920
      ]
    }
  },
  "conclave-capstone-signal": {
    "portrait": {
      "home": [
        0,
        0
      ],
      "ridge-forge": [
        180,
        200
      ],
      "upper-relay": [
        0,
        390
      ],
      "crown": [
        180,
        550
      ],
      "rival-ridge": [
        0,
        790
      ],
      "rival-upper": [
        180,
        1000
      ],
      "lower-root": [
        1000,
        0
      ],
      "depot": [
        1000,
        250
      ],
      "lower-relay": [
        810,
        420
      ],
      "balance": [
        1000,
        580
      ],
      "rival-store": [
        810,
        790
      ],
      "rival-lower": [
        1000,
        1000
      ],
      "switch": [
        500,
        200
      ],
      "center": [
        500,
        500
      ],
      "rival-center": [
        500,
        850
      ]
    },
    "landscape": {
      "home": [
        15,
        80
      ],
      "ridge-forge": [
        190,
        75
      ],
      "upper-relay": [
        330,
        90
      ],
      "lower-root": [
        20,
        930
      ],
      "depot": [
        190,
        920
      ],
      "lower-relay": [
        345,
        920
      ],
      "switch": [
        205,
        495
      ],
      "crown": [
        515,
        100
      ],
      "balance": [
        515,
        900
      ],
      "center": [
        515,
        500
      ],
      "rival-upper": [
        970,
        80
      ],
      "rival-ridge": [
        760,
        95
      ],
      "rival-center": [
        760,
        500
      ],
      "rival-lower": [
        975,
        930
      ],
      "rival-store": [
        760,
        920
      ]
    }
  },
  "conclave-capstone-supply": {
    "portrait": {
      "home": [
        0,
        0
      ],
      "ridge-forge": [
        180,
        200
      ],
      "upper-relay": [
        0,
        390
      ],
      "crown": [
        180,
        550
      ],
      "rival-ridge": [
        0,
        790
      ],
      "rival-upper": [
        180,
        1000
      ],
      "lower-root": [
        1000,
        0
      ],
      "depot": [
        1000,
        250
      ],
      "lower-relay": [
        810,
        420
      ],
      "balance": [
        1000,
        580
      ],
      "rival-store": [
        810,
        790
      ],
      "rival-lower": [
        1000,
        1000
      ],
      "switch": [
        500,
        200
      ],
      "center": [
        500,
        500
      ],
      "rival-center": [
        500,
        850
      ]
    },
    "landscape": {
      "home": [
        15,
        80
      ],
      "ridge-forge": [
        190,
        75
      ],
      "upper-relay": [
        330,
        90
      ],
      "lower-root": [
        20,
        930
      ],
      "depot": [
        190,
        920
      ],
      "lower-relay": [
        345,
        920
      ],
      "switch": [
        205,
        495
      ],
      "crown": [
        515,
        100
      ],
      "balance": [
        515,
        900
      ],
      "center": [
        515,
        500
      ],
      "rival-upper": [
        970,
        80
      ],
      "rival-ridge": [
        760,
        95
      ],
      "rival-center": [
        760,
        500
      ],
      "rival-lower": [
        975,
        930
      ],
      "rival-store": [
        760,
        920
      ]
    }
  },
  "conclave-neutral-signal": {
    "portrait": {
      "home": [
        0,
        0
      ],
      "ridge-forge": [
        180,
        200
      ],
      "upper-relay": [
        0,
        390
      ],
      "crown": [
        180,
        550
      ],
      "rival-ridge": [
        0,
        790
      ],
      "rival-upper": [
        180,
        1000
      ],
      "lower-root": [
        1000,
        0
      ],
      "depot": [
        1000,
        250
      ],
      "lower-relay": [
        810,
        420
      ],
      "balance": [
        1000,
        580
      ],
      "rival-store": [
        810,
        790
      ],
      "rival-lower": [
        1000,
        1000
      ],
      "switch": [
        500,
        200
      ],
      "center": [
        500,
        500
      ],
      "rival-center": [
        500,
        850
      ]
    },
    "landscape": {
      "home": [
        15,
        80
      ],
      "ridge-forge": [
        190,
        75
      ],
      "upper-relay": [
        330,
        90
      ],
      "lower-root": [
        20,
        930
      ],
      "depot": [
        190,
        920
      ],
      "lower-relay": [
        345,
        920
      ],
      "switch": [
        205,
        495
      ],
      "crown": [
        515,
        100
      ],
      "balance": [
        515,
        900
      ],
      "center": [
        515,
        500
      ],
      "rival-upper": [
        970,
        80
      ],
      "rival-ridge": [
        760,
        95
      ],
      "rival-center": [
        760,
        500
      ],
      "rival-lower": [
        975,
        930
      ],
      "rival-store": [
        760,
        920
      ]
    }
  },
  "conclave-neutral-supply": {
    "portrait": {
      "home": [
        0,
        0
      ],
      "ridge-forge": [
        180,
        200
      ],
      "upper-relay": [
        0,
        390
      ],
      "crown": [
        180,
        550
      ],
      "rival-ridge": [
        0,
        790
      ],
      "rival-upper": [
        180,
        1000
      ],
      "lower-root": [
        1000,
        0
      ],
      "depot": [
        1000,
        250
      ],
      "lower-relay": [
        810,
        420
      ],
      "balance": [
        1000,
        580
      ],
      "rival-store": [
        810,
        790
      ],
      "rival-lower": [
        1000,
        1000
      ],
      "switch": [
        500,
        200
      ],
      "center": [
        500,
        500
      ],
      "rival-center": [
        500,
        850
      ]
    },
    "landscape": {
      "home": [
        15,
        80
      ],
      "ridge-forge": [
        190,
        75
      ],
      "upper-relay": [
        330,
        90
      ],
      "lower-root": [
        20,
        930
      ],
      "depot": [
        190,
        920
      ],
      "lower-relay": [
        345,
        920
      ],
      "switch": [
        205,
        495
      ],
      "crown": [
        515,
        100
      ],
      "balance": [
        515,
        900
      ],
      "center": [
        515,
        500
      ],
      "rival-upper": [
        970,
        80
      ],
      "rival-ridge": [
        760,
        95
      ],
      "rival-center": [
        760,
        500
      ],
      "rival-lower": [
        975,
        930
      ],
      "rival-store": [
        760,
        920
      ]
    }
  }
};
export const metadata={
  "conclave-signal-opening": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Earn actual Signal Circuit signature to open upper Citadel Ridge route; choosing this route leaves rival’s southern lock prepared. Legitimate conquest still progresses without signature entry.",
    "objective": "circuit"
  },
  "conclave-supply-opening": {
    "rivalDoctrines": {
      "copper": "deep-anchor"
    },
    "note": "Earn actual43/47 deposited Cache quotas to secure occupied supplied lower Citadel Depot; choosing this route leaves rival’s upper Signal mark prepared. Legitimate conquest still progresses without signature entry.",
    "objective": "commit"
  },
  "conclave-signal-counterthrust": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival southern Lock openly prepared because Supply branch unchosen. Use the upper timed Gate while planning a lower recapture. Hold both Locks.",
    "objective": "hold"
  },
  "conclave-supply-redoubt": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Rival upper Signal is occupied because Signal branch unchosen. Your owned lower Store and middle Forge support alternate scoring race; capture/cut rival Signal rather than direct Ridge route. You already occupy lower scoring Mark and Upper Wall, rival holds upper scoring Signal; openly opposed supplied score starts. Only Upper Signal and Lower Mark score: the center Relay is a valuable supply and counterattack target, not an extra free score. The disclosed supply-route deployment is heavier at the occupied lower reserve and middle Forge, counterbalancing rival upper forward Signal preparation. Enemy openly uses Fortification rather than Expansion, principally guarding its advanced Signal line.",
    "objective": "circuit"
  },
  "conclave-capstone-signal": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Earned Signal opens the actual phased direct Upper Relay→Crown route. Enemy lower Relay still occupied; no extra player units, lower branch harder. Hold upper Crown and lower Balance30s using meaningful alternate paths. Rival now also occupies Balance, connecting prepared lower Relay supply.",
    "objective": "hold"
  },
  "conclave-capstone-supply": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Earned Supply means seven of same starting player force distributed into owned lower Depot (Home24 not31), instantly supplied lower route. Enemy upper Relay occupied and direct Ridge edge absent. Hold both Crown and Balance30s. Opponent occupies central relay and Crown, supplying upper prepared Relay via actual routes.",
    "objective": "hold"
  },
  "conclave-neutral-signal": {
    "rivalDoctrines": {
      "copper": "fortification"
    },
    "note": "Ordinary Signal conquest did not earn direct Ridge crossing. Same rival forward lower Relay preparation, same player force budget; common center path and lower route remain legal. Rival also occupies supplied Balance.",
    "objective": "hold"
  },
  "conclave-neutral-supply": {
    "rivalDoctrines": {
      "copper": "echo-root"
    },
    "note": "Ordinary Supply conquest did not earn distributed Depot. Same rival forward upper Relay preparation, same total player starting units still concentrated in Home; ordinary purchase/capture route available. Opponent also holds center and Crown.",
    "objective": "hold"
  }
};
export const labels={
  "conclave-signal-opening": {
    "home": "Home",
    "signal-forge": "Signal Forge",
    "middle-guard": "Middle Guard",
    "supply-root": "Supply Root",
    "supply-relay": "Supply Relay",
    "signal-crown": "Signal Crown",
    "crossing": "Crossing",
    "lower-crown": "Lower Crown",
    "rival-home": "Rival Home",
    "rival-signal": "Rival Signal",
    "rival-bridge": "Rival Bridge",
    "rival-lower": "Rival Lower",
    "rival-root": "Rival Root"
  },
  "conclave-supply-opening": {
    "home": "Home",
    "forge": "Forge",
    "lower-root": "Lower Root",
    "lower-depot": "Lower Depot",
    "center": "Center",
    "cache-north": "Cache North",
    "wall": "Wall",
    "cache-south": "Cache South",
    "rival-home": "Rival Home",
    "rival-upper": "Rival Upper",
    "rival-wall": "Rival Wall",
    "rival-depot": "Rival Depot"
  },
  "conclave-signal-counterthrust": {
    "home": "Home",
    "upper-gate": "Upper Gate",
    "lower-root": "Lower Root",
    "south-forge": "South Forge",
    "mid-vault": "Mid Vault",
    "northern-lock": "Northern Lock",
    "middle": "Middle",
    "southern-lock": "Southern Lock",
    "rival-home": "Rival Home",
    "rival-upper-root": "Rival Upper Root",
    "rival-upper": "Rival Upper",
    "rival-mid": "Rival Mid",
    "rival-south": "Rival South"
  },
  "conclave-supply-redoubt": {
    "home": "Home",
    "upper-root": "Upper Root",
    "upper-wall": "Upper Wall",
    "lower-store": "Lower Store",
    "mid-forge": "Mid Forge",
    "signal-mark": "Signal Mark",
    "center-mark": "Center Mark",
    "lower-mark": "Lower Mark",
    "rival": "Rival",
    "rival-gate": "Rival Gate",
    "rival-forge": "Rival Forge",
    "rival-root": "Rival Root",
    "rival-vault": "Rival Vault"
  },
  "conclave-capstone-signal": {
    "home": "Home",
    "ridge-forge": "Ridge Forge",
    "upper-relay": "Upper Relay",
    "lower-root": "Lower Root",
    "depot": "Depot",
    "lower-relay": "Lower Relay",
    "switch": "Switch",
    "crown": "Crown",
    "balance": "Balance",
    "center": "Center",
    "rival-upper": "Rival Upper",
    "rival-ridge": "Rival Ridge",
    "rival-center": "Rival Center",
    "rival-lower": "Rival Lower",
    "rival-store": "Rival Store"
  },
  "conclave-capstone-supply": {
    "home": "Home",
    "ridge-forge": "Ridge Forge",
    "upper-relay": "Upper Relay",
    "lower-root": "Lower Root",
    "depot": "Depot",
    "lower-relay": "Lower Relay",
    "switch": "Switch",
    "crown": "Crown",
    "balance": "Balance",
    "center": "Center",
    "rival-upper": "Rival Upper",
    "rival-ridge": "Rival Ridge",
    "rival-center": "Rival Center",
    "rival-lower": "Rival Lower",
    "rival-store": "Rival Store"
  },
  "conclave-neutral-signal": {
    "home": "Home",
    "ridge-forge": "Ridge Forge",
    "upper-relay": "Upper Relay",
    "lower-root": "Lower Root",
    "depot": "Depot",
    "lower-relay": "Lower Relay",
    "switch": "Switch",
    "crown": "Crown",
    "balance": "Balance",
    "center": "Center",
    "rival-upper": "Rival Upper",
    "rival-ridge": "Rival Ridge",
    "rival-center": "Rival Center",
    "rival-lower": "Rival Lower",
    "rival-store": "Rival Store"
  },
  "conclave-neutral-supply": {
    "home": "Home",
    "ridge-forge": "Ridge Forge",
    "upper-relay": "Upper Relay",
    "lower-root": "Lower Root",
    "depot": "Depot",
    "lower-relay": "Lower Relay",
    "switch": "Switch",
    "crown": "Crown",
    "balance": "Balance",
    "center": "Center",
    "rival-upper": "Rival Upper",
    "rival-ridge": "Rival Ridge",
    "rival-center": "Rival Center",
    "rival-lower": "Rival Lower",
    "rival-store": "Rival Store"
  }
};
export const branchPlan={
  "id": "conclave-war-pilot",
  "name": "The Conclave War",
  "routeChoice": [
    {
      "id": "signal",
      "opening": "conclave-signal-opening",
      "signature": "circuit",
      "follow": "conclave-signal-counterthrust",
      "capstone": "conclave-capstone-signal",
      "fallback": "conclave-neutral-signal",
      "disclosure": "Win by actual Circuit to open the Citadel Ridge route; rival prepares Southern Lock on unchosen Supply front. Any other legitimate victory continues via neutral Citadel entry with the same disclosed rival preparation."
    },
    {
      "id": "supply",
      "opening": "conclave-supply-opening",
      "signature": "commit",
      "follow": "conclave-supply-redoubt",
      "capstone": "conclave-capstone-supply",
      "fallback": "conclave-neutral-supply",
      "disclosure": "Win by actual dual quota to secure seven starting units in supplied lower Citadel Depot; rival prepares Upper Signal on unchosen Signal front. Any other legitimate victory continues via neutral Citadel entry with the same disclosed rival preparation."
    }
  ],
  "notes": "Actual authored scenario identities; no offscreen simulated battle, no wall-clock or hidden bonus, comparable identical capstone player force totals. Meta registry persistence not implemented until independent qualification.",
  "rankedSeed": 2
};
