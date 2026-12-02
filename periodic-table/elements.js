// Excel原表から抽出した元素情報（単位 eV）
const elements = [
  {
    "n": 1,
    "symbol": "H",
    "row": 1,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 1.00794,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            13.6,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 1.00794,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            13.6,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 2,
    "symbol": "He",
    "row": 1,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 4.0026,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            24.6,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 4.0026,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            24.6,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 3,
    "symbol": "Li",
    "row": 2,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 6.941,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            55,
            "#ffffff"
          ],
          [
            "Kα1",
            54.3,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 6.941,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            55,
            "#ffffff"
          ],
          [
            "Kα1",
            54.3,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 4,
    "symbol": "Be",
    "row": 2,
    "col": 2,
    "bl": {
      "BL07": {
        "mass": 9.012182,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            111,
            "#ffffff"
          ],
          [
            "Kα1",
            108.5,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 9.012182,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            111,
            "#ffffff"
          ],
          [
            "Kα1",
            108.5,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 5,
    "symbol": "B",
    "row": 2,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": 10.811,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            188,
            "#ffffff"
          ],
          [
            "Kα1",
            183.3,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 10.811,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            188,
            "#ffffff"
          ],
          [
            "Kα1",
            183.3,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 6,
    "symbol": "C",
    "row": 2,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": 12.0107,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            284,
            "#ffffff"
          ],
          [
            "Kα1",
            277,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 12.0107,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            284,
            "#ffffff"
          ],
          [
            "Kα1",
            277,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 7,
    "symbol": "N",
    "row": 2,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": 14.0067,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            402,
            "#ffffff"
          ],
          [
            "Kα1",
            392.4,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 14.0067,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            402,
            "#ffffff"
          ],
          [
            "Kα1",
            392.4,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 8,
    "symbol": "O",
    "row": 2,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": 15.99994,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            532,
            "#ffffff"
          ],
          [
            "Kα1",
            524.9,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 15.99994,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            532,
            "#ffffff"
          ],
          [
            "Kα1",
            524.9,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 9,
    "symbol": "F",
    "row": 2,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": 18.9984032,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            685,
            "#ffffff"
          ],
          [
            "Kα1",
            676.8,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 18.9984032,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            685,
            "#ffffff"
          ],
          [
            "Kα1",
            676.8,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 10,
    "symbol": "Ne",
    "row": 2,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 20.1797,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            867,
            "#ffffff"
          ],
          [
            "Kα1",
            848.6,
            "#ffffff"
          ],
          [
            "L3",
            18,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 20.1797,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            867,
            "#ffffff"
          ],
          [
            "Kα1",
            848.6,
            "#ffffff"
          ],
          [
            "L3",
            18,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 11,
    "symbol": "Na",
    "row": 3,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 22.98976928,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1072,
            "#ffffff"
          ],
          [
            "Kα1",
            1040.98,
            "#ffffff"
          ],
          [
            "L3",
            31,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 22.98976928,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1072,
            "#ffffff"
          ],
          [
            "Kα1",
            1040.98,
            "#ffffff"
          ],
          [
            "L3",
            31,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 12,
    "symbol": "Mg",
    "row": 3,
    "col": 2,
    "bl": {
      "BL07": {
        "mass": 24.305,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1305,
            "#ffffff"
          ],
          [
            "Kα1",
            1253.6,
            "#ffffff"
          ],
          [
            "L3",
            51,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 24.305,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1305,
            "#ffffff"
          ],
          [
            "Kα1",
            1253.6,
            "#ffffff"
          ],
          [
            "L3",
            51,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 13,
    "symbol": "Al",
    "row": 3,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": 26.98153,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1560,
            "#ffffff"
          ],
          [
            "Kα1",
            1486.7,
            "#ffffff"
          ],
          [
            "L3",
            72.55,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 26.98153,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1560,
            "#ffffff"
          ],
          [
            "Kα1",
            1486.7,
            "#ffffff"
          ],
          [
            "L3",
            72.55,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 14,
    "symbol": "Si",
    "row": 3,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": 28.0855,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1839,
            "#ffffff"
          ],
          [
            "Kα1",
            1739.98,
            "#ffffff"
          ],
          [
            "L3",
            99.42,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 28.0855,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            1839,
            "#ffffff"
          ],
          [
            "Kα1",
            1739.98,
            "#ffffff"
          ],
          [
            "L3",
            99.42,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 15,
    "symbol": "P",
    "row": 3,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": 30.973762,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            2145.5,
            "#ffffff"
          ],
          [
            "Kα1",
            2013.7,
            "#ffffff"
          ],
          [
            "L3",
            132,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 30.973762,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            2145.5,
            "#FED3DD"
          ],
          [
            "Kα1",
            2013.7,
            "#FED3DD"
          ],
          [
            "L3",
            132,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 16,
    "symbol": "S",
    "row": 3,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": 32.065,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            2472,
            "#ffffff"
          ],
          [
            "Kα1",
            2307.84,
            "#ffffff"
          ],
          [
            "L3",
            165,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 32.065,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            2472,
            "#FED3DD"
          ],
          [
            "Kα1",
            2307.84,
            "#FED3DD"
          ],
          [
            "L3",
            165,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 17,
    "symbol": "Cl",
    "row": 3,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": 35.453,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            2822.4,
            "#ffffff"
          ],
          [
            "Kα1",
            2622.39,
            "#ffffff"
          ],
          [
            "L3",
            200,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 35.453,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            2822.4,
            "#FED3DD"
          ],
          [
            "Kα1",
            2622.39,
            "#FED3DD"
          ],
          [
            "L3",
            200,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 18,
    "symbol": "Ar",
    "row": 3,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 39.948,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            3203,
            "#ffffff"
          ],
          [
            "Kα1",
            2957.7,
            "#ffffff"
          ],
          [
            "L3",
            245,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 39.948,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            3203,
            "#FED3DD"
          ],
          [
            "Kα1",
            2957.7,
            "#FED3DD"
          ],
          [
            "L3",
            245,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 19,
    "symbol": "K",
    "row": 4,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 39.0983,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            3607,
            "#ffffff"
          ],
          [
            "Kα1",
            3313.8,
            "#ffffff"
          ],
          [
            "L3",
            294,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 39.0983,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            3607,
            "#FED3DD"
          ],
          [
            "Kα1",
            3313.8,
            "#FED3DD"
          ],
          [
            "L3",
            294,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 20,
    "symbol": "Ca",
    "row": 4,
    "col": 2,
    "bl": {
      "BL07": {
        "mass": 40.078,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            4038,
            "#ffffff"
          ],
          [
            "Kα1",
            3691.68,
            "#ffffff"
          ],
          [
            "L3",
            346.2,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 40.078,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            4038,
            "#FED3DD"
          ],
          [
            "Kα1",
            3691.68,
            "#FED3DD"
          ],
          [
            "L3",
            346.2,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 21,
    "symbol": "Sc",
    "row": 4,
    "col": 3,
    "bl": {
      "BL07": {
        "mass": 44.9559,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            4493,
            "#ffffff"
          ],
          [
            "Kα1",
            4090.6,
            "#ffffff"
          ],
          [
            "L3",
            402,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 44.9559,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            4493,
            "#FFFF00"
          ],
          [
            "Kα1",
            4090.6,
            "#FFFF00"
          ],
          [
            "L3",
            402,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 22,
    "symbol": "Ti",
    "row": 4,
    "col": 4,
    "bl": {
      "BL07": {
        "mass": 47.867,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            4966,
            "#b7dee8"
          ],
          [
            "Kα1",
            4510.84,
            "#b7dee8"
          ],
          [
            "L3",
            456,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 47.867,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            4966,
            "#FFFF00"
          ],
          [
            "Kα1",
            4510.84,
            "#FFFF00"
          ],
          [
            "L3",
            456,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 23,
    "symbol": "V",
    "row": 4,
    "col": 5,
    "bl": {
      "BL07": {
        "mass": 50.9415,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            5465,
            "#b7dee8"
          ],
          [
            "Kα1",
            4952.2,
            "#b7dee8"
          ],
          [
            "L3",
            513,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 50.9415,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            5465,
            "#FFFF00"
          ],
          [
            "Kα1",
            4952.2,
            "#FFFF00"
          ],
          [
            "L3",
            513,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 24,
    "symbol": "Cr",
    "row": 4,
    "col": 6,
    "bl": {
      "BL07": {
        "mass": 51.9961,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            5989,
            "#b7dee8"
          ],
          [
            "Kα1",
            5414.72,
            "#b7dee8"
          ],
          [
            "L3",
            575,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 51.9961,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            5989,
            "#FFFF00"
          ],
          [
            "Kα1",
            5414.72,
            "#FFFF00"
          ],
          [
            "L3",
            575,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 25,
    "symbol": "Mn",
    "row": 4,
    "col": 7,
    "bl": {
      "BL07": {
        "mass": 54.938,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            6539,
            "#b7dee8"
          ],
          [
            "Kα1",
            5898.75,
            "#b7dee8"
          ],
          [
            "L3",
            640,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 54.938,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            6539,
            "#FFFF00"
          ],
          [
            "Kα1",
            5898.75,
            "#FFFF00"
          ],
          [
            "L3",
            640,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 26,
    "symbol": "Fe",
    "row": 4,
    "col": 8,
    "bl": {
      "BL07": {
        "mass": 55.845,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            7112,
            "#b7dee8"
          ],
          [
            "Kα1",
            6403.84,
            "#b7dee8"
          ],
          [
            "L3",
            708,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 55.845,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            7112,
            "#FFFF00"
          ],
          [
            "Kα1",
            6403.84,
            "#FFFF00"
          ],
          [
            "L3",
            708,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 27,
    "symbol": "Co",
    "row": 4,
    "col": 9,
    "bl": {
      "BL07": {
        "mass": 58.933195,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            7709,
            "#b7dee8"
          ],
          [
            "Kα1",
            6930.32,
            "#b7dee8"
          ],
          [
            "L3",
            779,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 58.933195,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            7709,
            "#FFFF00"
          ],
          [
            "Kα1",
            6930.32,
            "#FFFF00"
          ],
          [
            "L3",
            779,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 28,
    "symbol": "Ni",
    "row": 4,
    "col": 10,
    "bl": {
      "BL07": {
        "mass": 58.6934,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            8333,
            "#b7dee8"
          ],
          [
            "Kα1",
            7478.15,
            "#b7dee8"
          ],
          [
            "L3",
            855,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 58.6934,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            8333,
            "#FFFF00"
          ],
          [
            "Kα1",
            7478.15,
            "#FFFF00"
          ],
          [
            "L3",
            855,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 29,
    "symbol": "Cu",
    "row": 4,
    "col": 11,
    "bl": {
      "BL07": {
        "mass": 63.546,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            8979,
            "#b7dee8"
          ],
          [
            "Kα1",
            8047.78,
            "#b7dee8"
          ],
          [
            "L3",
            931,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 63.546,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            8979,
            "#FFFF00"
          ],
          [
            "Kα1",
            8047.78,
            "#FFFF00"
          ],
          [
            "L3",
            931,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 30,
    "symbol": "Zn",
    "row": 4,
    "col": 12,
    "bl": {
      "BL07": {
        "mass": 65.409,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            9659,
            "#b7dee8"
          ],
          [
            "Kα1",
            8638.86,
            "#b7dee8"
          ],
          [
            "L3",
            1020,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 65.409,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            9659,
            "#FFFF00"
          ],
          [
            "Kα1",
            8638.86,
            "#FFFF00"
          ],
          [
            "L3",
            1020,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 31,
    "symbol": "Ga",
    "row": 4,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": 69.723,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            10367,
            "#b7dee8"
          ],
          [
            "Kα1",
            9251.74,
            "#b7dee8"
          ],
          [
            "L3",
            1115,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 69.723,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            10367,
            "#FFFF00"
          ],
          [
            "Kα1",
            9251.74,
            "#FFFF00"
          ],
          [
            "L3",
            1115,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 32,
    "symbol": "Ge",
    "row": 4,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": 72.64,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            11103,
            "#b7dee8"
          ],
          [
            "Kα1",
            9886.42,
            "#b7dee8"
          ],
          [
            "L3",
            1217,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 72.64,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            11103,
            "#FFFF00"
          ],
          [
            "Kα1",
            9886.42,
            "#FFFF00"
          ],
          [
            "L3",
            1217,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 33,
    "symbol": "As",
    "row": 4,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": 74.9216,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            11867,
            "#b7dee8"
          ],
          [
            "Kα1",
            10543.72,
            "#b7dee8"
          ],
          [
            "L3",
            1323,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 74.9216,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            11867,
            "#FFFF00"
          ],
          [
            "Kα1",
            10543.72,
            "#FFFF00"
          ],
          [
            "L3",
            1323,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 34,
    "symbol": "Se",
    "row": 4,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": 78.96,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            12658,
            "#b7dee8"
          ],
          [
            "Kα1",
            11222.4,
            "#b7dee8"
          ],
          [
            "L3",
            1436,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 78.96,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            12658,
            "#FFFF00"
          ],
          [
            "Kα1",
            11222.4,
            "#FFFF00"
          ],
          [
            "L3",
            1436,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 35,
    "symbol": "Br",
    "row": 4,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": 79.904,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            13474,
            "#b7dee8"
          ],
          [
            "Kα1",
            11924.2,
            "#b7dee8"
          ],
          [
            "L3",
            1550,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 79.904,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            13474,
            "#FFFF00"
          ],
          [
            "Kα1",
            11924.2,
            "#FFFF00"
          ],
          [
            "L3",
            1550,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 36,
    "symbol": "Kr",
    "row": 4,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 83.798,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            14326,
            "#b7dee8"
          ],
          [
            "Kα1",
            12649,
            "#b7dee8"
          ],
          [
            "L3",
            1675,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 83.798,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            14326,
            "#FFFF00"
          ],
          [
            "Kα1",
            12649,
            "#FFFF00"
          ],
          [
            "L3",
            1675,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 37,
    "symbol": "Rb",
    "row": 5,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 85.4678,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            15200,
            "#CCFF33"
          ],
          [
            "Kα1",
            13395.3,
            "#CCFF33"
          ],
          [
            "L3",
            1804,
            "#CCFF33"
          ],
          [
            "L2",
            1864,
            "#CCFF33"
          ],
          [
            "Lα1",
            1694,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 85.4678,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            15200,
            "#ffffff"
          ],
          [
            "Kα1",
            13395.3,
            "#ffffff"
          ],
          [
            "L3",
            1804,
            "#ffffff"
          ],
          [
            "L2",
            1864,
            "#ffffff"
          ],
          [
            "Lα1",
            1694,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 38,
    "symbol": "Sr",
    "row": 5,
    "col": 2,
    "bl": {
      "BL07": {
        "mass": 87.62,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            16105,
            "#CCFF33"
          ],
          [
            "Kα1",
            14165,
            "#CCFF33"
          ],
          [
            "L3",
            1940,
            "#CCFF33"
          ],
          [
            "L2",
            2007,
            "#CCFF33"
          ],
          [
            "Lα1",
            1806,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 87.62,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            16105,
            "#ffffff"
          ],
          [
            "Kα1",
            14165,
            "#ffffff"
          ],
          [
            "L3",
            1940,
            "#ffffff"
          ],
          [
            "L2",
            2007,
            "#ffffff"
          ],
          [
            "Lα1",
            1806,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 39,
    "symbol": "Y",
    "row": 5,
    "col": 3,
    "bl": {
      "BL07": {
        "mass": 88.90585,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            17038,
            "#CCFF33"
          ],
          [
            "Kα1",
            14958.4,
            "#CCFF33"
          ],
          [
            "L3",
            2080,
            "#CCFF33"
          ],
          [
            "L2",
            2156,
            "#CCFF33"
          ],
          [
            "Lα1",
            1923,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 88.90585,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            17038,
            "#ffffff"
          ],
          [
            "Kα1",
            14958.4,
            "#ffffff"
          ],
          [
            "L3",
            2080,
            "#ffffff"
          ],
          [
            "L2",
            2156,
            "#ffffff"
          ],
          [
            "Lα1",
            1923,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 40,
    "symbol": "Zr",
    "row": 5,
    "col": 4,
    "bl": {
      "BL07": {
        "mass": 91.224,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            17998,
            "#CCFF33"
          ],
          [
            "Kα1",
            15775.1,
            "#CCFF33"
          ],
          [
            "L3",
            2222,
            "#CCFF33"
          ],
          [
            "L2",
            2307,
            "#CCFF33"
          ],
          [
            "Lα1",
            2042,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 91.224,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            17998,
            "#FED3DD"
          ],
          [
            "Kα1",
            15775.1,
            "#FED3DD"
          ],
          [
            "L3",
            2222,
            "#FED3DD"
          ],
          [
            "L2",
            2307,
            "#FED3DD"
          ],
          [
            "Lα1",
            2042,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 41,
    "symbol": "Nb",
    "row": 5,
    "col": 5,
    "bl": {
      "BL07": {
        "mass": 92.90638,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            18986,
            "#CCFF33"
          ],
          [
            "Kα1",
            16615.1,
            "#CCFF33"
          ],
          [
            "L3",
            2371,
            "#CCFF33"
          ],
          [
            "L2",
            2465,
            "#CCFF33"
          ],
          [
            "Lα1",
            2166,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 92.90638,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            18986,
            "#FED3DD"
          ],
          [
            "Kα1",
            16615.1,
            "#FED3DD"
          ],
          [
            "L3",
            2371,
            "#FED3DD"
          ],
          [
            "L2",
            2465,
            "#FED3DD"
          ],
          [
            "Lα1",
            2166,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 42,
    "symbol": "Mo",
    "row": 5,
    "col": 6,
    "bl": {
      "BL07": {
        "mass": 95.94,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            20000,
            "#CCFF33"
          ],
          [
            "Kα1",
            17479.34,
            "#CCFF33"
          ],
          [
            "L3",
            2520,
            "#CCFF33"
          ],
          [
            "L2",
            2625,
            "#CCFF33"
          ],
          [
            "Lα1",
            2293,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 95.94,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            20000,
            "#FED3DD"
          ],
          [
            "Kα1",
            17479.34,
            "#FED3DD"
          ],
          [
            "L3",
            2520,
            "#FED3DD"
          ],
          [
            "L2",
            2625,
            "#FED3DD"
          ],
          [
            "Lα1",
            2293,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 43,
    "symbol": "Tc",
    "row": 5,
    "col": 7,
    "bl": {
      "BL07": {
        "mass": 98,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            21044,
            "#CCFF33"
          ],
          [
            "Kα1",
            18367.1,
            "#CCFF33"
          ],
          [
            "L3",
            2677,
            "#CCFF33"
          ],
          [
            "L2",
            2793,
            "#CCFF33"
          ],
          [
            "Lα1",
            2424,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 98,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            21044,
            "#FED3DD"
          ],
          [
            "Kα1",
            18367.1,
            "#FED3DD"
          ],
          [
            "L3",
            2677,
            "#FED3DD"
          ],
          [
            "L2",
            2793,
            "#FED3DD"
          ],
          [
            "Lα1",
            2424,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 44,
    "symbol": "Ru",
    "row": 5,
    "col": 8,
    "bl": {
      "BL07": {
        "mass": 101.07,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            22117,
            "#CCFF33"
          ],
          [
            "Kα1",
            19279.2,
            "#CCFF33"
          ],
          [
            "L3",
            2838,
            "#CCFF33"
          ],
          [
            "L2",
            2967,
            "#CCFF33"
          ],
          [
            "Lα1",
            2559,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 101.07,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            22117,
            "#FED3DD"
          ],
          [
            "Kα1",
            19279.2,
            "#FED3DD"
          ],
          [
            "L3",
            2838,
            "#FED3DD"
          ],
          [
            "L2",
            2967,
            "#FED3DD"
          ],
          [
            "Lα1",
            2559,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 45,
    "symbol": "Rh",
    "row": 5,
    "col": 9,
    "bl": {
      "BL07": {
        "mass": 102.9055,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            23220,
            "#CCFF33"
          ],
          [
            "Kα1",
            20216.1,
            "#CCFF33"
          ],
          [
            "L3",
            3004,
            "#CCFF33"
          ],
          [
            "L2",
            3146,
            "#CCFF33"
          ],
          [
            "Lα1",
            2697,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 102.9055,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            23220,
            "#FED3DD"
          ],
          [
            "Kα1",
            20216.1,
            "#FED3DD"
          ],
          [
            "L3",
            3004,
            "#FED3DD"
          ],
          [
            "L2",
            3146,
            "#FED3DD"
          ],
          [
            "Lα1",
            2697,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 46,
    "symbol": "Pd",
    "row": 5,
    "col": 10,
    "bl": {
      "BL07": {
        "mass": 106.42,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            24350,
            "#CCFF33"
          ],
          [
            "Kα1",
            21177.1,
            "#CCFF33"
          ],
          [
            "L3",
            3173,
            "#CCFF33"
          ],
          [
            "L2",
            3330,
            "#CCFF33"
          ],
          [
            "Lα1",
            2839,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 106.42,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            24350,
            "#FED3DD"
          ],
          [
            "Kα1",
            21177.1,
            "#FED3DD"
          ],
          [
            "L3",
            3173,
            "#FED3DD"
          ],
          [
            "L2",
            3330,
            "#FED3DD"
          ],
          [
            "Lα1",
            2839,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 47,
    "symbol": "Ag",
    "row": 5,
    "col": 11,
    "bl": {
      "BL07": {
        "mass": 107.8682,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            25514,
            "#CCFF33"
          ],
          [
            "Kα1",
            22162.92,
            "#CCFF33"
          ],
          [
            "L3",
            3351,
            "#CCFF33"
          ],
          [
            "L2",
            3524,
            "#CCFF33"
          ],
          [
            "Lα1",
            2984,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 107.8682,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            25514,
            "#FED3DD"
          ],
          [
            "Kα1",
            22162.92,
            "#FED3DD"
          ],
          [
            "L3",
            3351,
            "#FED3DD"
          ],
          [
            "L2",
            3524,
            "#FED3DD"
          ],
          [
            "Lα1",
            2984,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 48,
    "symbol": "Cd",
    "row": 5,
    "col": 12,
    "bl": {
      "BL07": {
        "mass": 112.411,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            26711,
            "#CCFF33"
          ],
          [
            "Kα1",
            23173.6,
            "#CCFF33"
          ],
          [
            "L3",
            3538,
            "#CCFF33"
          ],
          [
            "L2",
            3727,
            "#CCFF33"
          ],
          [
            "Lα1",
            3134,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 112.411,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            26711,
            "#FED3DD"
          ],
          [
            "Kα1",
            23173.6,
            "#FED3DD"
          ],
          [
            "L3",
            3538,
            "#FED3DD"
          ],
          [
            "L2",
            3727,
            "#FED3DD"
          ],
          [
            "Lα1",
            3134,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 49,
    "symbol": "In",
    "row": 5,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": 114.818,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            27940,
            "#CCFF33"
          ],
          [
            "Kα1",
            24209.7,
            "#CCFF33"
          ],
          [
            "L3",
            3730,
            "#CCFF33"
          ],
          [
            "L2",
            3938,
            "#CCFF33"
          ],
          [
            "Lα1",
            3287,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 114.818,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            27940,
            "#FED3DD"
          ],
          [
            "Kα1",
            24209.7,
            "#FED3DD"
          ],
          [
            "L3",
            3730,
            "#FED3DD"
          ],
          [
            "L2",
            3938,
            "#FED3DD"
          ],
          [
            "Lα1",
            3287,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 50,
    "symbol": "Sn",
    "row": 5,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": 118.71,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            29000,
            "#CCFF33"
          ],
          [
            "Kα1",
            25271,
            "#CCFF33"
          ],
          [
            "L3",
            3929,
            "#CCFF33"
          ],
          [
            "L2",
            4156,
            "#CCFF33"
          ],
          [
            "Lα1",
            3444,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 118.71,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            29000,
            "#FED3DD"
          ],
          [
            "Kα1",
            25271,
            "#FED3DD"
          ],
          [
            "L3",
            3929,
            "#FED3DD"
          ],
          [
            "L2",
            4156,
            "#FED3DD"
          ],
          [
            "Lα1",
            3444,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 51,
    "symbol": "Sb",
    "row": 5,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": 121.76,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            30491,
            "#CCFF33"
          ],
          [
            "Kα1",
            26359.1,
            "#CCFF33"
          ],
          [
            "L3",
            4132,
            "#CCFF33"
          ],
          [
            "L2",
            4380,
            "#CCFF33"
          ],
          [
            "Lα1",
            3605,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 121.76,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            30491,
            "#FED3DD"
          ],
          [
            "Kα1",
            26359.1,
            "#FED3DD"
          ],
          [
            "L3",
            4132,
            "#FED3DD"
          ],
          [
            "L2",
            4380,
            "#FED3DD"
          ],
          [
            "Lα1",
            3605,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 52,
    "symbol": "Te",
    "row": 5,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": 127.6,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            31814,
            "#CCFF33"
          ],
          [
            "Kα1",
            27472.3,
            "#CCFF33"
          ],
          [
            "L3",
            4341,
            "#CCFF33"
          ],
          [
            "L2",
            4612,
            "#CCFF33"
          ],
          [
            "Lα1",
            3769,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 127.6,
        "color": "#FED3DD",
        "lines": [
          [
            "K",
            31814,
            "#FED3DD"
          ],
          [
            "Kα1",
            27472.3,
            "#FED3DD"
          ],
          [
            "L3",
            4341,
            "#FED3DD"
          ],
          [
            "L2",
            4612,
            "#FED3DD"
          ],
          [
            "Lα1",
            3769,
            "#FED3DD"
          ]
        ]
      }
    }
  },
  {
    "n": 53,
    "symbol": "I",
    "row": 5,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": 126.90447,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            33169,
            "#CCFF33"
          ],
          [
            "Kα1",
            28612,
            "#CCFF33"
          ],
          [
            "L3",
            4557,
            "#CCFF33"
          ],
          [
            "L2",
            4852,
            "#CCFF33"
          ],
          [
            "Lα1",
            3938,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 126.90447,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            33169,
            "#FFFF00"
          ],
          [
            "Kα1",
            28612,
            "#FFFF00"
          ],
          [
            "L3",
            4557,
            "#FFFF00"
          ],
          [
            "L2",
            4852,
            "#FFFF00"
          ],
          [
            "Lα1",
            3938,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 54,
    "symbol": "Xe",
    "row": 5,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 131.293,
        "color": "#CCFF33",
        "lines": [
          [
            "K",
            34561,
            "#CCFF33"
          ],
          [
            "Kα1",
            29779,
            "#CCFF33"
          ],
          [
            "L3",
            4782,
            "#CCFF33"
          ],
          [
            "L2",
            5104,
            "#CCFF33"
          ],
          [
            "Lα1",
            4110,
            "#CCFF33"
          ]
        ]
      },
      "BL11": {
        "mass": 131.293,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            34561,
            "#FFFF00"
          ],
          [
            "Kα1",
            29779,
            "#FFFF00"
          ],
          [
            "L3",
            4782,
            "#FFFF00"
          ],
          [
            "L2",
            5104,
            "#FFFF00"
          ],
          [
            "Lα1",
            4110,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 55,
    "symbol": "Cs",
    "row": 6,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 132.90545,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            35985,
            "#b7dee8"
          ],
          [
            "L3",
            5012,
            "#b7dee8"
          ],
          [
            "L2",
            5359,
            "#b7dee8"
          ],
          [
            "Lα1",
            4286.5,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 132.90545,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            35985,
            "#FFFF00"
          ],
          [
            "L3",
            5012,
            "#FFFF00"
          ],
          [
            "L2",
            5359,
            "#FFFF00"
          ],
          [
            "Lα1",
            4286.5,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 56,
    "symbol": "Ba",
    "row": 6,
    "col": 2,
    "bl": {
      "BL07": {
        "mass": 137.327,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            37441,
            "#b7dee8"
          ],
          [
            "L3",
            5247,
            "#b7dee8"
          ],
          [
            "L2",
            5624,
            "#b7dee8"
          ],
          [
            "Lα1",
            4466.26,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 137.327,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            37441,
            "#FFFF00"
          ],
          [
            "L3",
            5247,
            "#FFFF00"
          ],
          [
            "L2",
            5624,
            "#FFFF00"
          ],
          [
            "Lα1",
            4466.26,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 57,
    "symbol": "La",
    "row": 8,
    "col": 4,
    "bl": {
      "BL07": {
        "mass": 138.90547,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            38925,
            "#b7dee8"
          ],
          [
            "L3",
            5483,
            "#b7dee8"
          ],
          [
            "L2",
            5891,
            "#b7dee8"
          ],
          [
            "Lα1",
            4650.97,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 138.90547,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            38925,
            "#FFFF00"
          ],
          [
            "L3",
            5483,
            "#FFFF00"
          ],
          [
            "L2",
            5891,
            "#FFFF00"
          ],
          [
            "Lα1",
            4650.97,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 58,
    "symbol": "Ce",
    "row": 8,
    "col": 5,
    "bl": {
      "BL07": {
        "mass": 140.116,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            40443,
            "#b7dee8"
          ],
          [
            "L3",
            5723,
            "#b7dee8"
          ],
          [
            "L2",
            6164,
            "#b7dee8"
          ],
          [
            "Lα1",
            4840.2,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 140.116,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            40443,
            "#FFFF00"
          ],
          [
            "L3",
            5723,
            "#FFFF00"
          ],
          [
            "L2",
            6164,
            "#FFFF00"
          ],
          [
            "Lα1",
            4840.2,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 59,
    "symbol": "Pr",
    "row": 8,
    "col": 6,
    "bl": {
      "BL07": {
        "mass": 140.90765,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            41991,
            "#b7dee8"
          ],
          [
            "L3",
            5964,
            "#b7dee8"
          ],
          [
            "L2",
            6440,
            "#b7dee8"
          ],
          [
            "Lα1",
            5033.7,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 140.90765,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            41991,
            "#FFFF00"
          ],
          [
            "L3",
            5964,
            "#FFFF00"
          ],
          [
            "L2",
            6440,
            "#FFFF00"
          ],
          [
            "Lα1",
            5033.7,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 60,
    "symbol": "Nd",
    "row": 8,
    "col": 7,
    "bl": {
      "BL07": {
        "mass": 144.242,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            43569,
            "#b7dee8"
          ],
          [
            "L3",
            6208,
            "#b7dee8"
          ],
          [
            "L2",
            6722,
            "#b7dee8"
          ],
          [
            "Lα1",
            5230.4,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 144.242,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            43569,
            "#FFFF00"
          ],
          [
            "L3",
            6208,
            "#FFFF00"
          ],
          [
            "L2",
            6722,
            "#FFFF00"
          ],
          [
            "Lα1",
            5230.4,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 61,
    "symbol": "Pm",
    "row": 8,
    "col": 8,
    "bl": {
      "BL07": {
        "mass": 145,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            45184,
            "#b7dee8"
          ],
          [
            "L3",
            6459,
            "#b7dee8"
          ],
          [
            "L2",
            7013,
            "#b7dee8"
          ],
          [
            "Lα1",
            5432.5,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 145,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            45184,
            "#FFFF00"
          ],
          [
            "L3",
            6459,
            "#FFFF00"
          ],
          [
            "L2",
            7013,
            "#FFFF00"
          ],
          [
            "Lα1",
            5432.5,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 62,
    "symbol": "Sm",
    "row": 8,
    "col": 9,
    "bl": {
      "BL07": {
        "mass": 150.36,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            46834,
            "#b7dee8"
          ],
          [
            "L3",
            6716,
            "#b7dee8"
          ],
          [
            "L2",
            7312,
            "#b7dee8"
          ],
          [
            "Lα1",
            5636.1,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 150.36,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            46834,
            "#FFFF00"
          ],
          [
            "L3",
            6716,
            "#FFFF00"
          ],
          [
            "L2",
            7312,
            "#FFFF00"
          ],
          [
            "Lα1",
            5636.1,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 63,
    "symbol": "Eu",
    "row": 8,
    "col": 10,
    "bl": {
      "BL07": {
        "mass": 151.964,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            48519,
            "#b7dee8"
          ],
          [
            "L3",
            6977,
            "#b7dee8"
          ],
          [
            "L2",
            7617,
            "#b7dee8"
          ],
          [
            "Lα1",
            5845.7,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 151.964,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            48519,
            "#FFFF00"
          ],
          [
            "L3",
            6977,
            "#FFFF00"
          ],
          [
            "L2",
            7617,
            "#FFFF00"
          ],
          [
            "Lα1",
            5845.7,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 64,
    "symbol": "Gd",
    "row": 8,
    "col": 11,
    "bl": {
      "BL07": {
        "mass": 157.25,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            50239,
            "#b7dee8"
          ],
          [
            "L3",
            7243,
            "#b7dee8"
          ],
          [
            "L2",
            7930,
            "#b7dee8"
          ],
          [
            "Lα1",
            6057.2,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 157.25,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            50239,
            "#FFFF00"
          ],
          [
            "L3",
            7243,
            "#FFFF00"
          ],
          [
            "L2",
            7930,
            "#FFFF00"
          ],
          [
            "Lα1",
            6057.2,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 65,
    "symbol": "Tb",
    "row": 8,
    "col": 12,
    "bl": {
      "BL07": {
        "mass": 158.92535,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            51996,
            "#b7dee8"
          ],
          [
            "L3",
            7514,
            "#b7dee8"
          ],
          [
            "L2",
            8252,
            "#b7dee8"
          ],
          [
            "Lα1",
            6272.8,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 158.92535,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            51996,
            "#FFFF00"
          ],
          [
            "L3",
            7514,
            "#FFFF00"
          ],
          [
            "L2",
            8252,
            "#FFFF00"
          ],
          [
            "Lα1",
            6272.8,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 66,
    "symbol": "Dy",
    "row": 8,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": 162.5,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            53789,
            "#b7dee8"
          ],
          [
            "L3",
            7790,
            "#b7dee8"
          ],
          [
            "L2",
            8581,
            "#b7dee8"
          ],
          [
            "Lα1",
            6495.2,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 162.5,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            53789,
            "#FFFF00"
          ],
          [
            "L3",
            7790,
            "#FFFF00"
          ],
          [
            "L2",
            8581,
            "#FFFF00"
          ],
          [
            "Lα1",
            6495.2,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 67,
    "symbol": "Ho",
    "row": 8,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": 164.93,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            55618,
            "#b7dee8"
          ],
          [
            "L3",
            8071,
            "#b7dee8"
          ],
          [
            "L2",
            8918,
            "#b7dee8"
          ],
          [
            "Lα1",
            6719.8,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 164.93,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            55618,
            "#FFFF00"
          ],
          [
            "L3",
            8071,
            "#FFFF00"
          ],
          [
            "L2",
            8918,
            "#FFFF00"
          ],
          [
            "Lα1",
            6719.8,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 68,
    "symbol": "Er",
    "row": 8,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": 167.259,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            57486,
            "#b7dee8"
          ],
          [
            "L3",
            8358,
            "#b7dee8"
          ],
          [
            "L2",
            9264,
            "#b7dee8"
          ],
          [
            "Lα1",
            6948.7,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 167.259,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            57486,
            "#FFFF00"
          ],
          [
            "L3",
            8358,
            "#FFFF00"
          ],
          [
            "L2",
            9264,
            "#FFFF00"
          ],
          [
            "Lα1",
            6948.7,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 69,
    "symbol": "Tm",
    "row": 8,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": 168.934,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            59390,
            "#b7dee8"
          ],
          [
            "L3",
            8648,
            "#b7dee8"
          ],
          [
            "L2",
            9617,
            "#b7dee8"
          ],
          [
            "Lα1",
            7179.9,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 168.934,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            59390,
            "#FFFF00"
          ],
          [
            "L3",
            8648,
            "#FFFF00"
          ],
          [
            "L2",
            9617,
            "#FFFF00"
          ],
          [
            "Lα1",
            7179.9,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 70,
    "symbol": "Yb",
    "row": 8,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": 173.04,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            61332,
            "#b7dee8"
          ],
          [
            "L3",
            8944,
            "#b7dee8"
          ],
          [
            "L2",
            9978,
            "#b7dee8"
          ],
          [
            "Lα1",
            7415.6,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 173.04,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            61332,
            "#FFFF00"
          ],
          [
            "L3",
            8944,
            "#FFFF00"
          ],
          [
            "L2",
            9978,
            "#FFFF00"
          ],
          [
            "Lα1",
            7415.6,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 71,
    "symbol": "Lu",
    "row": 8,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 174.967,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            63314,
            "#b7dee8"
          ],
          [
            "L3",
            9244,
            "#b7dee8"
          ],
          [
            "L2",
            10349,
            "#b7dee8"
          ],
          [
            "Lα1",
            7655.5,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 174.967,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            63314,
            "#FFFF00"
          ],
          [
            "L3",
            9244,
            "#FFFF00"
          ],
          [
            "L2",
            10349,
            "#FFFF00"
          ],
          [
            "Lα1",
            7655.5,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 72,
    "symbol": "Hf",
    "row": 6,
    "col": 4,
    "bl": {
      "BL07": {
        "mass": 178.49,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            65351,
            "#b7dee8"
          ],
          [
            "L3",
            9561,
            "#b7dee8"
          ],
          [
            "L2",
            10739,
            "#b7dee8"
          ],
          [
            "Lα1",
            7899,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 178.49,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            65351,
            "#FFFF00"
          ],
          [
            "L3",
            9561,
            "#FFFF00"
          ],
          [
            "L2",
            10739,
            "#FFFF00"
          ],
          [
            "Lα1",
            7899,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 73,
    "symbol": "Ta",
    "row": 6,
    "col": 5,
    "bl": {
      "BL07": {
        "mass": 180.94788,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            67416,
            "#b7dee8"
          ],
          [
            "L3",
            9881,
            "#b7dee8"
          ],
          [
            "L2",
            11136,
            "#b7dee8"
          ],
          [
            "Lα1",
            8146.1,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 180.94788,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            67416,
            "#FFFF00"
          ],
          [
            "L3",
            9881,
            "#FFFF00"
          ],
          [
            "L2",
            11136,
            "#FFFF00"
          ],
          [
            "Lα1",
            8146.1,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 74,
    "symbol": "W",
    "row": 6,
    "col": 6,
    "bl": {
      "BL07": {
        "mass": 183.84,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            69525,
            "#b7dee8"
          ],
          [
            "L3",
            10207,
            "#b7dee8"
          ],
          [
            "L2",
            11544,
            "#b7dee8"
          ],
          [
            "Lα1",
            8397.6,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 183.84,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            69525,
            "#FFFF00"
          ],
          [
            "L3",
            10207,
            "#FFFF00"
          ],
          [
            "L2",
            11544,
            "#FFFF00"
          ],
          [
            "Lα1",
            8397.6,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 75,
    "symbol": "Re",
    "row": 6,
    "col": 7,
    "bl": {
      "BL07": {
        "mass": 186.207,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            71676,
            "#b7dee8"
          ],
          [
            "L3",
            10535,
            "#b7dee8"
          ],
          [
            "L2",
            11959,
            "#b7dee8"
          ],
          [
            "Lα1",
            8652.5,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 186.207,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            71676,
            "#FFFF00"
          ],
          [
            "L3",
            10535,
            "#FFFF00"
          ],
          [
            "L2",
            11959,
            "#FFFF00"
          ],
          [
            "Lα1",
            8652.5,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 76,
    "symbol": "Os",
    "row": 6,
    "col": 8,
    "bl": {
      "BL07": {
        "mass": 190.23,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            73871,
            "#b7dee8"
          ],
          [
            "L3",
            10871,
            "#b7dee8"
          ],
          [
            "L2",
            12385,
            "#b7dee8"
          ],
          [
            "Lα1",
            8911.7,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 190.23,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            73871,
            "#FFFF00"
          ],
          [
            "L3",
            10871,
            "#FFFF00"
          ],
          [
            "L2",
            12385,
            "#FFFF00"
          ],
          [
            "Lα1",
            8911.7,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 77,
    "symbol": "Ir",
    "row": 6,
    "col": 9,
    "bl": {
      "BL07": {
        "mass": 192.217,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            76111,
            "#b7dee8"
          ],
          [
            "L3",
            11215,
            "#b7dee8"
          ],
          [
            "L2",
            12824,
            "#b7dee8"
          ],
          [
            "Lα1",
            9175.1,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 192.217,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            76111,
            "#FFFF00"
          ],
          [
            "L3",
            11215,
            "#FFFF00"
          ],
          [
            "L2",
            12824,
            "#FFFF00"
          ],
          [
            "Lα1",
            9175.1,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 78,
    "symbol": "Pt",
    "row": 6,
    "col": 10,
    "bl": {
      "BL07": {
        "mass": 195.084,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            78395,
            "#b7dee8"
          ],
          [
            "L3",
            11564,
            "#b7dee8"
          ],
          [
            "L2",
            13273,
            "#b7dee8"
          ],
          [
            "Lα1",
            9442.3,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 195.084,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            78395,
            "#FFFF00"
          ],
          [
            "L3",
            11564,
            "#FFFF00"
          ],
          [
            "L2",
            13273,
            "#FFFF00"
          ],
          [
            "Lα1",
            9442.3,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 79,
    "symbol": "Au",
    "row": 6,
    "col": 11,
    "bl": {
      "BL07": {
        "mass": 196.966569,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            80725,
            "#b7dee8"
          ],
          [
            "L3",
            11919,
            "#b7dee8"
          ],
          [
            "L2",
            13734,
            "#b7dee8"
          ],
          [
            "Lα1",
            9713.3,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 196.966569,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            80725,
            "#FFFF00"
          ],
          [
            "L3",
            11919,
            "#FFFF00"
          ],
          [
            "L2",
            13734,
            "#FFFF00"
          ],
          [
            "Lα1",
            9713.3,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 80,
    "symbol": "Hg",
    "row": 6,
    "col": 12,
    "bl": {
      "BL07": {
        "mass": 200.59,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            83102,
            "#b7dee8"
          ],
          [
            "L3",
            12284,
            "#b7dee8"
          ],
          [
            "L2",
            14209,
            "#b7dee8"
          ],
          [
            "Lα1",
            9988.8,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 200.59,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            83102,
            "#FFFF00"
          ],
          [
            "L3",
            12284,
            "#FFFF00"
          ],
          [
            "L2",
            14209,
            "#FFFF00"
          ],
          [
            "Lα1",
            9988.8,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 81,
    "symbol": "Tl",
    "row": 6,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": 204.3833,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            85530,
            "#b7dee8"
          ],
          [
            "L3",
            12658,
            "#b7dee8"
          ],
          [
            "L2",
            14698,
            "#b7dee8"
          ],
          [
            "Lα1",
            10268.5,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 204.3833,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            85530,
            "#FFFF00"
          ],
          [
            "L3",
            12658,
            "#FFFF00"
          ],
          [
            "L2",
            14698,
            "#FFFF00"
          ],
          [
            "Lα1",
            10268.5,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 82,
    "symbol": "Pb",
    "row": 6,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": 207.2,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            88005,
            "#b7dee8"
          ],
          [
            "L3",
            13035,
            "#b7dee8"
          ],
          [
            "L2",
            15200,
            "#b7dee8"
          ],
          [
            "Lα1",
            10551.5,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 207.2,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            88005,
            "#FFFF00"
          ],
          [
            "L3",
            13035,
            "#FFFF00"
          ],
          [
            "L2",
            15200,
            "#FFFF00"
          ],
          [
            "Lα1",
            10551.5,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 83,
    "symbol": "Bi",
    "row": 6,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": 208.98,
        "color": "#b7dee8",
        "lines": [
          [
            "K",
            90526,
            "#b7dee8"
          ],
          [
            "L3",
            13419,
            "#b7dee8"
          ],
          [
            "L2",
            15711,
            "#b7dee8"
          ],
          [
            "Lα1",
            10838.8,
            "#b7dee8"
          ]
        ]
      },
      "BL11": {
        "mass": 208.98,
        "color": "#FFFF00",
        "lines": [
          [
            "K",
            90526,
            "#FFFF00"
          ],
          [
            "L3",
            13419,
            "#FFFF00"
          ],
          [
            "L2",
            15711,
            "#FFFF00"
          ],
          [
            "Lα1",
            10838.8,
            "#FFFF00"
          ]
        ]
      }
    }
  },
  {
    "n": 84,
    "symbol": "Po",
    "row": 6,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": 209,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            93105,
            "#ffffff"
          ],
          [
            "L3",
            13814,
            "#ffffff"
          ],
          [
            "L2",
            16244,
            "#ffffff"
          ],
          [
            "Lα1",
            11130.8,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 209,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            93105,
            "#ffffff"
          ],
          [
            "L3",
            13814,
            "#ffffff"
          ],
          [
            "L2",
            16244,
            "#ffffff"
          ],
          [
            "Lα1",
            11130.8,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 85,
    "symbol": "At",
    "row": 6,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": 210,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            95730,
            "#ffffff"
          ],
          [
            "L3",
            14214,
            "#ffffff"
          ],
          [
            "L2",
            16785,
            "#ffffff"
          ],
          [
            "Lα1",
            11426.8,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 210,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            95730,
            "#ffffff"
          ],
          [
            "L3",
            14214,
            "#ffffff"
          ],
          [
            "L2",
            16785,
            "#ffffff"
          ],
          [
            "Lα1",
            11426.8,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 86,
    "symbol": "Rn",
    "row": 6,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": 222,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            98404,
            "#ffffff"
          ],
          [
            "L3",
            14619,
            "#ffffff"
          ],
          [
            "L2",
            17337,
            "#ffffff"
          ],
          [
            "Lα1",
            11727,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 222,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            98404,
            "#ffffff"
          ],
          [
            "L3",
            14619,
            "#ffffff"
          ],
          [
            "L2",
            17337,
            "#ffffff"
          ],
          [
            "Lα1",
            11727,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 87,
    "symbol": "Fr",
    "row": 7,
    "col": 1,
    "bl": {
      "BL07": {
        "mass": 223,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            101137,
            "#ffffff"
          ],
          [
            "L3",
            15031,
            "#ffffff"
          ],
          [
            "Lα1",
            12031.3,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 223,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            101137,
            "#ffffff"
          ],
          [
            "L3",
            15031,
            "#ffffff"
          ],
          [
            "Lα1",
            12031.3,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 88,
    "symbol": "Ra",
    "row": 7,
    "col": 2,
    "bl": {
      "BL07": {
        "mass": 226,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            103922,
            "#ffffff"
          ],
          [
            "L3",
            15444,
            "#ffffff"
          ],
          [
            "Lα1",
            12339.7,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 226,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            103922,
            "#ffffff"
          ],
          [
            "L3",
            15444,
            "#ffffff"
          ],
          [
            "Lα1",
            12339.7,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 89,
    "symbol": "Ac",
    "row": 9,
    "col": 4,
    "bl": {
      "BL07": {
        "mass": 227,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            106755,
            "#ffffff"
          ],
          [
            "L3",
            15871,
            "#ffffff"
          ],
          [
            "Lα1",
            12652,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 227,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            106755,
            "#ffffff"
          ],
          [
            "L3",
            15871,
            "#ffffff"
          ],
          [
            "Lα1",
            12652,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 90,
    "symbol": "Th",
    "row": 9,
    "col": 5,
    "bl": {
      "BL07": {
        "mass": 232.038,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            109651,
            "#ffffff"
          ],
          [
            "L3",
            16300,
            "#ffffff"
          ],
          [
            "Lα1",
            12968.7,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 232.038,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            109651,
            "#ffffff"
          ],
          [
            "L3",
            16300,
            "#ffffff"
          ],
          [
            "Lα1",
            12968.7,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 91,
    "symbol": "Pa",
    "row": 9,
    "col": 6,
    "bl": {
      "BL07": {
        "mass": 231.03588,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            112601,
            "#ffffff"
          ],
          [
            "L3",
            16733,
            "#ffffff"
          ],
          [
            "Lα1",
            13290.7,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 231.03588,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            112601,
            "#ffffff"
          ],
          [
            "L3",
            16733,
            "#ffffff"
          ],
          [
            "Lα1",
            13290.7,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 92,
    "symbol": "U",
    "row": 9,
    "col": 7,
    "bl": {
      "BL07": {
        "mass": 238.02891,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            115606,
            "#ffffff"
          ],
          [
            "L3",
            17166,
            "#ffffff"
          ],
          [
            "Lα1",
            13614.7,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": 238.02891,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            115606,
            "#ffffff"
          ],
          [
            "L3",
            17166,
            "#ffffff"
          ],
          [
            "Lα1",
            13614.7,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 93,
    "symbol": "Np",
    "row": 9,
    "col": 8,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            118678,
            "#ffffff"
          ],
          [
            "L3",
            17610,
            "#ffffff"
          ],
          [
            "Lα1",
            13944.1,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            118678,
            "#ffffff"
          ],
          [
            "L3",
            17610,
            "#ffffff"
          ],
          [
            "Lα1",
            13944.1,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 94,
    "symbol": "Pu",
    "row": 9,
    "col": 9,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            121818,
            "#ffffff"
          ],
          [
            "L3",
            18057,
            "#ffffff"
          ],
          [
            "Lα1",
            14278.6,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            121818,
            "#ffffff"
          ],
          [
            "L3",
            18057,
            "#ffffff"
          ],
          [
            "Lα1",
            14278.6,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 95,
    "symbol": "Am",
    "row": 9,
    "col": 10,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            125027,
            "#ffffff"
          ],
          [
            "L3",
            18504,
            "#ffffff"
          ],
          [
            "Lα1",
            14617.2,
            "#ffffff"
          ]
        ]
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": [
          [
            "K",
            125027,
            "#ffffff"
          ],
          [
            "L3",
            18504,
            "#ffffff"
          ],
          [
            "Lα1",
            14617.2,
            "#ffffff"
          ]
        ]
      }
    }
  },
  {
    "n": 96,
    "symbol": "Cm",
    "row": 9,
    "col": 11,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 97,
    "symbol": "Bk",
    "row": 9,
    "col": 12,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 98,
    "symbol": "Cf",
    "row": 9,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 99,
    "symbol": "Es",
    "row": 9,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 100,
    "symbol": "Fm",
    "row": 9,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 101,
    "symbol": "Md",
    "row": 9,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 102,
    "symbol": "No",
    "row": 9,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 103,
    "symbol": "Lr",
    "row": 9,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 104,
    "symbol": "Rf",
    "row": 7,
    "col": 4,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 105,
    "symbol": "Db",
    "row": 7,
    "col": 5,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 106,
    "symbol": "Sg",
    "row": 7,
    "col": 6,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 107,
    "symbol": "Bh",
    "row": 7,
    "col": 7,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 108,
    "symbol": "Hs",
    "row": 7,
    "col": 8,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 109,
    "symbol": "Mt",
    "row": 7,
    "col": 9,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 110,
    "symbol": "Ds",
    "row": 7,
    "col": 10,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 111,
    "symbol": "Rg",
    "row": 7,
    "col": 11,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 112,
    "symbol": "Cn",
    "row": 7,
    "col": 12,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 113,
    "symbol": "Nh",
    "row": 7,
    "col": 13,
    "bl": {
      "BL07": {
        "mass": "286u",
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": "286u",
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 114,
    "symbol": "Fl",
    "row": 7,
    "col": 14,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 115,
    "symbol": "Mc",
    "row": 7,
    "col": 15,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 116,
    "symbol": "Lv",
    "row": 7,
    "col": 16,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 117,
    "symbol": "Ts",
    "row": 7,
    "col": 17,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  },
  {
    "n": 118,
    "symbol": "Og",
    "row": 7,
    "col": 18,
    "bl": {
      "BL07": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      },
      "BL11": {
        "mass": null,
        "color": "#ffffff",
        "lines": []
      }
    }
  }
];
const legends = {"BL07": [["BL07 HX-XAFS", "#CCFF33"], ["BL07 HX-XAFS\n(with HR-mirror)", "#b7dee8"]], "BL11": [["BL11 HX-XAFS", "#FFFF00"], ["BL11 Tender-XAFS\n (He atmosphere, 1 atm)", "#FED3DD"]]};
const references = {"BL07": ["・理科年表（2005），国立天文台編，丸善.", "・新版 アグネ元素周期表（第2版），アグネ技術センター.", "・日本XAFS研究会編，『XAFSの基礎と応用』，講談社.", "・ X-ray Data Booklet (LBNL)"], "BL11": ["・理科年表（2005），国立天文台編，丸善.", "・新版 アグネ元素周期表（第2版），アグネ技術センター.", "・日本XAFS研究会編，『XAFSの基礎と応用』，講談社.", "・ X-ray Data Booklet (LBNL)"]};
