// 時刻表データ(京急空港線 2025年12月13日改正＋2026年11月ダイヤ変更ぶん)。発車:京急公式各駅時刻表/NAVITIME、到着:NAVITIME(2026/11/10取得)、ダイヤ変更ぶん:京急公式ニュースリリース(2026/11/11確認)
function T(s){return s.split(" ").map(x=>{const [d,r,t,p]=x.split(",");return {m:+d,r:+r,t,p:+p}})}
const GO_WD=T("319,8,特,1 325,8,普,4 336,5,快,1 338,8,急,4 346,5,快,4 351,9,急,1 360,5,快,1 366,8,急,4 375,9,急,4 381,8,急,1 386,5,快,1 389,8,急,4 396,8,特,4 400,8,急,1 405,8,急,1 412,8,急,1 417,6,快,1 422,9,急,4 428,8,急,1 436,9,急,1 440,8,急,1 442,9,普,4 451,8,急,1 454,9,普,4 461,8,急,1 468,5,快,1 471,9,急,1 478,5,快,1 482,9,特,4 485,8,急,1 489,7,快,1 496,8,急,1 498,9,特,4 504,9,急,1 508,8,特,4 515,8,急,1 519,9,普,4 527,8,急,1 531,8,普,4 535,9,急,1 540,8,特,4 545,8,急,1 552,8,普,4 556,8,急,1 565,9,急,1 573,8,普,4 577,9,急,1 585,8,特,1 594,5,快,1 596,8,急,4 604,8,急,4 605,9,急,1 613,8,急,4 616,9,急,1 624,8,急,4 628,8,急,1 634,8,急,4 638,9,急,1 646,9,急,1 656,8,急,4 664,8,特,1 673,5,快,1 674,8,急,4 684,8,特,1 694,8,急,4 704,9,特,1 712,6,快,1 714,8,急,4 724,9,特,1 734,8,急,4 744,9,特,1 752,6,快,1 754,8,急,4 764,9,特,1 774,8,急,4 784,9,特,1 792,6,快,1 794,8,急,4 804,9,特,1 814,8,急,4 824,9,特,1 832,6,快,1 834,8,急,4 844,9,特,1 854,8,急,4 864,9,特,1 872,6,快,1 874,8,急,4 884,9,特,1 894,8,急,4 904,9,特,1 912,6,快,1 914,8,急,4 924,9,特,1 934,8,急,4 943,5,快,1 945,8,急,4 952,6,快,1 954,8,急,4 962,6,快,1 964,8,急,4 972,6,快,1 974,8,急,4 979,8,特,1 982,8,急,4 988,8,急,1 993,8,普,4 999,8,急,1 1003,8,急,4 1009,9,急,1 1014,8,急,4 1020,9,急,1 1024,8,急,4 1034,9,急,1 1037,8,急,4 1045,8,急,1 1047,8,急,4 1055,8,急,1 1057,8,急,4 1065,8,急,1 1068,8,急,4 1075,8,急,1 1077,8,急,4 1085,8,急,1 1087,8,急,4 1095,8,急,1 1097,8,急,4 1105,8,急,1 1108,8,急,4 1115,8,急,1 1117,8,急,4 1125,8,急,1 1127,8,急,4 1134,8,急,4 1137,8,急,1 1139,8,急,4 1146,8,急,1 1149,8,急,4 1155,8,急,1 1159,8,急,4 1166,8,急,1 1169,8,急,4 1175,8,急,1 1178,9,急,4 1186,8,急,1 1188,9,急,4 1195,8,急,1 1206,8,急,1 1211,8,急,4 1214,8,急,1 1221,8,急,4 1227,8,急,1 1232,8,急,4 1235,8,急,1 1242,8,急,4 1245,8,急,1 1253,8,急,1 1256,8,急,4 1263,8,急,4 1265,8,急,1 1272,8,急,4 1275,8,急,1 1283,8,急,4 1286,8,急,1 1294,9,急,1 1296,9,急,4 1303,8,急,4 1307,8,急,1 1318,8,急,1 1327,9,急,1 1336,8,急,1 1347,8,急,1 1356,8,急,1 1362,8,普,4 1368,8,急,1 1377,8,普,4 1382,8,急,1 1394,8,普,4 1402,8,急,1 1412,8,急,1 1423,8,普,4 1430,8,普,4 1436,8,普,1 1455,8,急,1");
const GO_HD=T("319,8,特,1 325,8,普,4 336,5,快,1 339,8,急,4 348,5,快,4 353,8,急,1 363,8,普,4 369,8,急,1 377,8,急,4 382,9,急,1 390,8,急,1 398,8,急,4 403,8,急,1 411,8,普,1 419,8,急,4 424,9,急,1 429,8,急,4 434,8,急,1 439,8,急,4 444,8,急,1 449,8,急,4 453,8,急,1 459,8,急,4 463,8,急,1 469,8,急,4 473,8,急,1 479,8,急,4 483,8,急,1 489,8,急,4 493,8,急,1 499,8,急,4 503,8,急,1 509,8,急,4 513,8,急,1 519,8,急,4 524,8,急,1 529,8,急,4 534,9,急,1 539,8,急,4 545,8,急,1 549,8,急,4 555,8,急,1 559,8,急,4 564,9,急,1 571,6,快,1 575,8,急,4 584,8,特,1 591,8,急,4 597,8,特,1 604,8,特,1 614,8,急,4 625,8,特,1 632,6,快,1 634,8,急,4 645,8,特,1 654,8,急,4 664,9,特,1 672,6,快,1 674,8,急,4 684,9,特,1 694,8,急,4 704,9,特,1 712,6,快,1 714,8,急,4 724,9,特,1 734,8,急,4 744,9,特,1 752,6,快,1 754,8,急,4 764,9,特,1 774,8,急,4 784,9,特,1 792,6,快,1 794,8,急,4 804,9,特,1 814,8,急,4 824,9,特,1 832,6,快,1 834,8,急,4 844,9,特,1 854,8,急,4 864,9,特,1 872,6,快,1 874,8,急,4 884,9,特,1 894,8,急,4 904,9,特,1 912,6,快,1 914,8,急,4 924,9,特,1 934,8,急,4 944,9,特,1 952,6,快,1 954,8,急,4 964,9,特,1 974,8,急,4 984,9,特,1 992,6,快,1 994,8,急,4 1004,9,特,1 1014,8,急,4 1024,9,特,1 1032,6,快,1 1034,8,急,4 1044,9,特,1 1054,8,急,4 1064,9,特,1 1072,6,快,1 1074,8,急,4 1084,9,特,1 1094,8,急,4 1104,9,特,1 1112,6,快,1 1114,8,急,4 1124,9,特,1 1134,8,急,4 1144,9,特,1 1155,8,急,1 1162,5,快,1 1163,8,急,4 1175,8,急,1 1182,5,快,1 1183,8,急,4 1195,8,急,1 1202,5,快,1 1203,8,急,4 1215,8,急,1 1222,5,快,1 1223,8,急,4 1235,8,急,1 1242,5,快,1 1243,8,急,4 1255,8,急,1 1262,5,快,1 1263,8,急,4 1275,8,急,1 1282,5,快,1 1283,8,急,4 1295,8,急,1 1302,8,普,4 1305,8,急,1 1314,8,急,1 1318,8,急,4 1329,9,急,1 1340,8,普,4 1344,9,急,1 1354,9,急,1 1360,8,急,1 1367,8,急,1 1374,8,急,1 1380,8,普,4 1389,8,急,1 1404,8,急,1 1420,9,急,1 1426,8,普,1 1435,8,急,1");
const BK_WD=T("326,8,急,0 337,5,快,0 342,8,急,0 351,8,急,0 359,8,急,0 364,8,急,0 371,9,急,0 376,8,急,0 384,8,普,0 392,8,急,0 397,9,急,0 401,9,急,0 407,8,急,0 414,9,急,0 418,8,急,0 423,8,急,0 428,8,急,0 436,9,急,0 439,8,急,0 449,9,急,0 454,10,急,0 459,8,急,0 464,10,急,0 468,9,急,0 472,9,急,0 480,9,急,0 484,8,急,0 490,9,普,0 493,9,急,0 499,9,普,0 504,8,急,0 509,9,急,0 515,8,急,0 520,10,急,0 525,9,急,0 530,8,急,0 535,9,急,0 540,8,急,0 546,10,急,0 551,8,急,0 556,8,急,0 561,9,急,0 568,8,急,0 573,8,急,0 576,8,急,0 581,9,急,0 590,8,急,0 594,5,快,0 602,8,特,0 609,8,特,0 615,8,急,0 623,5,快,0 625,8,急,0 633,5,快,0 635,8,急,0 644,6,快,0 647,8,急,0 654,5,快,0 660,8,急,0 669,9,特,0 680,8,急,0 685,5,快,0 689,9,特,0 700,8,急,0 709,9,特,0 720,8,急,0 725,5,快,0 729,9,特,0 740,8,急,0 749,9,特,0 760,8,急,0 765,5,快,0 769,9,特,0 780,8,急,0 789,9,特,0 800,8,急,0 805,5,快,0 809,9,特,0 820,8,急,0 829,9,特,0 840,8,急,0 845,5,快,0 849,9,特,0 860,8,急,0 869,9,特,0 880,8,急,0 885,5,快,0 889,9,特,0 900,8,急,0 909,9,特,0 920,8,急,0 925,5,快,0 929,8,特,0 939,8,急,0 944,5,快,0 949,8,急,0 953,5,快,0 958,9,急,0 961,8,急,0 969,8,特,0 975,8,急,0 978,8,急,0 984,8,急,0 989,9,急,0 995,8,急,0 1000,8,急,0 1005,8,急,0 1009,8,急,0 1014,6,快,0 1019,8,急,0 1021,9,急,0 1030,8,急,0 1032,8,急,0 1041,9,急,0 1044,8,急,0 1052,8,急,0 1055,8,急,0 1063,8,急,0 1065,8,急,0 1073,8,急,0 1075,8,急,0 1081,8,急,0 1084,9,急,0 1092,9,急,0 1095,8,急,0 1103,8,急,0 1105,8,急,0 1113,8,急,0 1115,8,急,0 1122,9,急,0 1124,8,急,0 1132,9,急,0 1135,8,急,0 1142,8,急,0 1145,8,急,0 1151,8,急,0 1154,9,急,0 1161,8,急,0 1164,8,急,0 1171,8,急,0 1173,9,急,0 1181,9,急,0 1184,8,急,0 1191,9,急,0 1196,9,急,0 1201,8,急,0 1206,8,急,0 1211,8,急,0 1218,8,急,0 1223,8,急,0 1230,9,急,0 1233,8,急,0 1239,10,急,0 1243,8,急,0 1250,8,急,0 1254,5,快,0 1261,8,急,0 1263,8,急,0 1271,8,急,0 1274,8,急,0 1282,8,急,0 1286,5,快,0 1292,8,急,0 1294,9,急,0 1303,8,特,0 1307,5,快,0 1311,8,急,0 1315,8,急,0 1323,8,急,0 1331,8,特,0 1336,9,急,0 1348,8,急,0 1358,8,急,0 1365,8,特,0 1374,8,急,0 1379,8,急,0 1389,8,急,0 1399,8,急,0 1408,8,急,0 1417,8,急,0 1425,8,急,0 1431,9,急,0 1441,8,普,0 1448,5,快,0 1453,8,普,0");
const BK_HD=T("326,8,急,0 336,9,急,0 343,8,急,0 350,9,普,0 360,9,急,0 369,8,急,0 379,8,急,0 386,8,急,0 394,8,急,0 398,9,普,0 403,8,急,0 409,8,急,0 416,8,急,0 426,8,急,0 431,8,急,0 436,8,急,0 445,8,急,0 449,8,急,0 455,8,急,0 459,8,急,0 465,8,急,0 469,8,急,0 475,8,急,0 479,8,急,0 485,8,急,0 489,8,急,0 495,8,急,0 499,8,急,0 505,8,急,0 509,8,急,0 515,8,急,0 520,8,急,0 525,8,急,0 530,8,急,0 535,8,急,0 540,8,急,0 545,8,急,0 550,8,急,0 555,8,急,0 560,8,急,0 563,8,急,0 569,8,急,0 574,5,快,0 579,8,急,0 588,8,急,0 599,9,急,0 605,5,快,0 609,9,特,0 620,8,急,0 629,9,特,0 640,8,急,0 645,5,快,0 649,9,特,0 660,8,急,0 669,9,特,0 680,8,急,0 685,5,快,0 689,9,特,0 700,8,急,0 709,9,特,0 720,8,急,0 725,5,快,0 729,9,特,0 740,8,急,0 749,9,特,0 760,8,急,0 765,5,快,0 769,9,特,0 780,8,急,0 789,9,特,0 800,8,急,0 805,5,快,0 809,9,特,0 820,8,急,0 829,9,特,0 840,8,急,0 845,5,快,0 849,9,特,0 860,8,急,0 869,9,特,0 880,8,急,0 885,5,快,0 889,9,特,0 900,8,急,0 909,9,特,0 920,8,急,0 925,5,快,0 929,9,特,0 940,8,急,0 949,9,特,0 960,8,急,0 965,5,快,0 969,9,特,0 980,8,急,0 989,9,特,0 1000,8,急,0 1005,5,快,0 1009,9,特,0 1020,8,急,0 1029,9,特,0 1040,8,急,0 1045,5,快,0 1049,9,特,0 1060,8,急,0 1069,9,特,0 1080,8,急,0 1085,5,快,0 1089,9,特,0 1100,8,急,0 1109,9,特,0 1120,8,急,0 1125,5,快,0 1129,9,特,0 1140,8,急,0 1145,5,快,0 1150,8,特,0 1161,5,快,0 1163,8,急,0 1173,5,快,0 1178,8,特,0 1183,8,急,0 1193,5,快,0 1198,8,特,0 1203,8,急,0 1213,5,快,0 1218,8,特,0 1223,8,急,0 1233,5,快,0 1238,8,特,0 1243,8,急,0 1253,5,快,0 1258,8,特,0 1263,8,急,0 1273,5,快,0 1278,8,特,0 1283,8,急,0 1293,5,快,0 1300,8,特,0 1310,8,急,0 1313,9,急,0 1323,5,快,0 1327,9,急,0 1337,8,急,0 1343,8,急,0 1350,8,急,0 1362,8,急,0 1370,9,急,0 1375,9,急,0 1384,8,急,0 1391,9,急,0 1400,8,特,0 1404,8,急,0 1417,8,急,0 1431,8,急,0 1440,8,普,0 1448,5,快,0");
// ===== 2026年11月ダイヤ変更ぶん(京急公式ニュースリリース 2026/10/20発表) =====
// 土休日は2026/11/21、平日は2026/11/24から下の表に自動で切り替わる。それ以外は現行表と同じ。
// 変更点: (共通)蒲田始発まわりの発車順入れ替え 普通5:17発/特急5:21発、(土休日)6時台の急行を増発パターンに、(平日)T3発8:10普通→8:11急行。
// ※土休日6時台の急行の番線は発表に無いため従来パターンからの推定。
const DIA_HD_FROM=new Date(2026,10,21),DIA_WD_FROM=new Date(2026,10,24);
const GO_WD2=T("317,8,普,4 321,8,特,1 336,5,快,1 338,8,急,4 346,5,快,4 351,9,急,1 360,5,快,1 366,8,急,4 375,9,急,4 381,8,急,1 386,5,快,1 388,8,急,4 396,8,特,4 400,8,急,1 405,8,急,1 412,8,急,1 417,6,快,1 422,8,急,4 427,9,急,1 436,9,急,1 439,9,急,1 441,10,普,4 451,8,急,1 454,9,普,4 461,8,急,1 468,5,快,1 470,9,急,1 477,5,快,1 482,9,特,4 485,8,急,1 489,7,快,1 496,8,急,1 498,9,特,4 504,9,急,1 508,8,特,4 515,8,急,1 520,8,普,4 527,8,急,1 531,8,普,4 535,9,急,1 540,8,特,4 545,8,急,1 552,8,普,4 556,8,急,1 565,8,急,1 573,8,普,4 577,8,急,1 584,9,特,1 594,5,快,1 596,8,急,4 603,8,急,4 606,8,急,1 613,8,急,4 616,9,急,1 624,8,急,4 628,8,急,1 634,8,急,4 638,9,急,1 646,9,急,1 656,8,急,4 664,9,特,1 673,5,快,1 674,8,急,4 684,8,特,1 694,8,急,4 704,9,特,1 712,6,快,1 714,8,急,4 724,9,特,1 734,8,急,4 744,9,特,1 752,6,快,1 754,8,急,4 764,9,特,1 774,8,急,4 784,9,特,1 792,6,快,1 794,8,急,4 804,9,特,1 814,8,急,4 824,9,特,1 832,6,快,1 834,8,急,4 844,9,特,1 854,8,急,4 864,9,特,1 872,6,快,1 874,8,急,4 884,9,特,1 894,8,急,4 904,9,特,1 912,6,快,1 914,8,急,4 924,9,特,1 934,8,急,4 943,5,快,1 944,8,急,4 952,5,快,1 954,8,急,4 962,6,快,1 964,8,急,4 972,5,快,1 973,8,急,4 979,8,特,1 982,8,急,4 989,8,急,1 999,8,急,1 1003,8,急,4 1009,8,急,1 1015,8,急,4 1020,9,急,1 1025,8,急,4 1034,9,急,1 1037,8,急,4 1045,8,急,1 1048,8,急,4 1055,8,急,1 1058,8,急,4 1065,8,急,1 1068,8,急,4 1075,8,急,1 1078,8,急,4 1085,8,急,1 1088,8,急,4 1095,8,急,1 1098,8,急,4 1105,8,急,1 1109,8,急,4 1115,8,急,1 1118,8,急,4 1125,8,急,1 1127,8,急,4 1136,8,急,1 1139,8,急,4 1146,8,急,1 1148,8,急,4 1155,8,急,1 1159,8,急,4 1166,8,急,1 1169,8,急,4 1175,8,急,1 1177,8,急,4 1186,8,急,1 1188,9,急,4 1196,8,急,1 1206,8,急,1 1210,8,急,4 1214,8,急,1 1221,8,急,4 1227,8,急,1 1232,8,急,4 1235,8,急,1 1242,8,急,4 1245,8,急,1 1253,8,急,1 1256,8,急,4 1263,8,急,4 1265,8,急,1 1272,8,急,4 1275,8,急,1 1282,8,急,4 1285,9,急,1 1288,8,急,4 1294,9,急,1 1298,8,急,4 1306,8,急,1 1318,8,急,1 1327,8,急,1 1336,8,急,1 1347,8,急,1 1355,8,急,1 1362,8,普,4 1368,8,急,1 1377,8,普,4 1382,8,急,1 1394,8,普,4 1402,8,急,1 1412,8,急,1 1423,8,普,4 1430,8,普,4 1436,8,普,1 1455,8,急,1");
const GO_HD2=T("317,8,普,4 321,8,特,1 336,5,快,1 338,8,急,4 346,5,快,4 352,8,急,1 363,8,急,1 371,9,急,1 377,8,急,4 383,8,急,1 392,9,急,1 398,8,急,4 404,9,急,1 413,8,急,1 419,8,急,4 424,8,急,1 429,8,急,4 434,8,急,1 439,8,急,4 444,8,急,1 449,8,急,4 453,8,急,1 459,8,急,4 463,8,急,1 469,8,急,4 473,8,急,1 479,8,急,4 483,8,急,1 489,8,急,4 493,8,急,1 499,8,急,4 503,8,急,1 509,8,急,4 513,8,急,1 519,8,急,4 524,8,急,1 529,8,急,4 534,9,急,1 539,8,急,4 545,8,急,1 549,8,急,4 555,8,急,1 559,8,急,4 564,9,急,1 571,6,快,1 575,8,急,4 584,8,特,1 591,8,急,4 597,8,特,1 604,8,特,1 614,8,急,4 625,8,特,1 632,6,快,1 634,8,急,4 645,8,特,1 654,8,急,4 664,9,特,1 672,6,快,1 674,8,急,4 684,9,特,1 694,8,急,4 704,9,特,1 712,6,快,1 714,8,急,4 724,9,特,1 734,8,急,4 744,9,特,1 752,6,快,1 754,8,急,4 764,9,特,1 774,8,急,4 784,9,特,1 792,6,快,1 794,8,急,4 804,9,特,1 814,8,急,4 824,9,特,1 832,6,快,1 834,8,急,4 844,9,特,1 854,8,急,4 864,9,特,1 872,6,快,1 874,8,急,4 884,9,特,1 894,8,急,4 904,9,特,1 912,6,快,1 914,8,急,4 924,9,特,1 934,8,急,4 944,9,特,1 952,6,快,1 954,8,急,4 964,9,特,1 974,8,急,4 984,9,特,1 992,6,快,1 994,8,急,4 1004,9,特,1 1014,8,急,4 1024,9,特,1 1032,6,快,1 1034,8,急,4 1044,9,特,1 1054,8,急,4 1064,9,特,1 1072,6,快,1 1074,8,急,4 1084,9,特,1 1094,8,急,4 1104,9,特,1 1112,6,快,1 1114,8,急,4 1124,9,特,1 1134,8,急,4 1144,9,特,1 1155,8,急,1 1162,5,快,1 1163,8,急,4 1175,8,急,1 1182,5,快,1 1183,8,急,4 1195,8,急,1 1202,5,快,1 1203,8,急,4 1215,8,急,1 1222,5,快,1 1223,8,急,4 1235,8,急,1 1242,5,快,1 1243,8,急,4 1255,8,急,1 1262,5,快,1 1263,8,急,4 1275,8,急,1 1282,5,快,1 1283,8,急,4 1295,8,急,1 1302,8,普,4 1305,8,急,1 1314,8,急,1 1318,8,急,4 1329,9,急,1 1340,8,普,4 1344,9,急,1 1354,8,急,1 1360,8,急,1 1367,8,急,1 1374,8,急,1 1380,8,普,4 1389,8,急,1 1404,8,急,1 1420,9,急,1 1426,8,普,1 1435,8,急,1");
const BK_HD2=T("326,8,急,0 334,9,急,0 344,5,快,0 351,8,急,0 362,8,急,0 367,9,急,0 374,8,急,0 383,9,急,0 394,8,急,0 400,8,普,0 404,9,急,0 411,8,急,0 416,8,急,0 426,8,急,0 430,9,急,0 436,8,急,0 445,8,急,0 449,8,急,0 455,8,急,0 459,8,急,0 465,8,急,0 469,8,急,0 475,8,急,0 479,8,急,0 485,8,急,0 489,8,急,0 495,8,急,0 499,8,急,0 505,8,急,0 509,8,急,0 515,8,急,0 520,8,急,0 525,8,急,0 530,8,急,0 535,8,急,0 540,8,急,0 545,8,急,0 550,8,急,0 555,8,急,0 560,8,急,0 563,8,急,0 569,8,急,0 574,5,快,0 579,8,急,0 588,8,急,0 600,8,急,0 605,5,快,0 609,9,特,0 620,8,急,0 629,9,特,0 640,8,急,0 645,5,快,0 649,9,特,0 660,8,急,0 669,9,特,0 680,8,急,0 685,5,快,0 689,9,特,0 700,8,急,0 709,9,特,0 720,8,急,0 725,5,快,0 729,9,特,0 740,8,急,0 749,9,特,0 760,8,急,0 765,5,快,0 769,9,特,0 780,8,急,0 789,9,特,0 800,8,急,0 805,5,快,0 809,9,特,0 820,8,急,0 829,9,特,0 840,8,急,0 845,5,快,0 849,9,特,0 860,8,急,0 869,9,特,0 880,8,急,0 885,5,快,0 889,9,特,0 900,8,急,0 909,9,特,0 920,8,急,0 925,5,快,0 929,9,特,0 940,8,急,0 949,9,特,0 960,8,急,0 965,5,快,0 969,9,特,0 980,8,急,0 989,9,特,0 1000,8,急,0 1005,5,快,0 1009,9,特,0 1020,8,急,0 1029,9,特,0 1040,8,急,0 1045,5,快,0 1049,9,特,0 1060,8,急,0 1069,9,特,0 1080,8,急,0 1085,5,快,0 1089,9,特,0 1100,8,急,0 1109,9,特,0 1120,8,急,0 1125,5,快,0 1129,9,特,0 1140,8,急,0 1145,5,快,0 1150,8,特,0 1161,5,快,0 1163,8,急,0 1173,5,快,0 1178,8,特,0 1183,8,急,0 1193,5,快,0 1198,8,特,0 1203,8,急,0 1213,5,快,0 1218,8,特,0 1223,8,急,0 1233,5,快,0 1238,8,特,0 1243,8,急,0 1253,5,快,0 1258,8,特,0 1263,8,急,0 1273,5,快,0 1278,8,特,0 1283,8,急,0 1293,5,快,0 1300,8,特,0 1310,8,急,0 1313,9,急,0 1323,5,快,0 1327,9,急,0 1337,8,急,0 1343,8,急,0 1350,8,急,0 1362,8,急,0 1370,9,急,0 1376,8,急,0 1384,8,急,0 1391,9,急,0 1400,8,特,0 1404,8,急,0 1417,8,急,0 1431,8,急,0 1440,8,普,0 1448,5,快,0");
const BK_WD2=T("326,8,急,0 337,5,快,0 341,9,急,0 351,8,急,0 359,8,急,0 363,9,急,0 371,8,急,0 376,8,急,0 383,9,普,0 391,9,急,0 397,9,急,0 401,9,急,0 407,8,急,0 414,9,急,0 418,8,急,0 423,8,急,0 428,8,急,0 436,9,急,0 439,8,急,0 449,9,急,0 454,10,急,0 459,8,急,0 464,10,急,0 468,9,急,0 472,9,急,0 480,9,急,0 484,8,急,0 491,8,急,0 493,9,急,0 499,9,普,0 504,8,急,0 509,9,急,0 515,8,急,0 520,11,急,0 525,9,急,0 530,8,急,0 535,9,急,0 540,8,急,0 546,9,急,0 551,8,急,0 556,9,急,0 561,9,急,0 568,8,急,0 573,8,急,0 576,8,急,0 581,8,急,0 590,8,急,0 594,5,快,0 601,8,特,0 609,8,特,0 615,8,急,0 623,5,快,0 625,8,急,0 633,5,快,0 635,8,急,0 644,6,快,0 646,9,急,0 654,5,快,0 660,8,急,0 669,9,特,0 680,8,急,0 685,5,快,0 689,9,特,0 700,8,急,0 709,9,特,0 720,8,急,0 725,5,快,0 729,9,特,0 740,8,急,0 749,9,特,0 760,8,急,0 765,5,快,0 769,9,特,0 780,8,急,0 789,9,特,0 800,8,急,0 805,5,快,0 809,9,特,0 820,8,急,0 829,9,特,0 840,8,急,0 845,5,快,0 849,9,特,0 860,8,急,0 869,9,特,0 880,8,急,0 885,5,快,0 889,9,特,0 900,8,急,0 909,9,特,0 920,8,急,0 925,5,快,0 929,8,特,0 939,8,急,0 944,5,快,0 949,8,急,0 953,5,快,0 958,9,急,0 961,8,急,0 968,9,特,0 975,8,急,0 977,8,急,0 985,8,急,0 988,9,急,0 995,8,急,0 1000,8,急,0 1010,8,急,0 1016,8,急,0 1020,9,急,0 1030,8,急,0 1032,8,急,0 1040,8,急,0 1043,9,急,0 1050,9,急,0 1053,8,急,0 1061,8,急,0 1063,9,急,0 1071,8,急,0 1074,8,急,0 1080,9,急,0 1084,8,急,0 1090,9,急,0 1094,8,急,0 1101,9,急,0 1104,8,急,0 1111,8,急,0 1114,8,急,0 1120,8,急,0 1123,8,急,0 1132,8,急,0 1134,9,急,0 1141,8,急,0 1144,8,急,0 1151,8,急,0 1154,8,急,0 1161,8,急,0 1164,8,急,0 1170,9,急,0 1173,8,急,0 1181,9,急,0 1184,8,急,0 1192,9,急,0 1197,8,急,0 1201,8,急,0 1205,8,急,0 1211,8,急,0 1218,8,急,0 1223,8,急,0 1230,9,急,0 1233,8,急,0 1239,10,急,0 1243,8,急,0 1250,8,急,0 1254,5,快,0 1261,8,急,0 1263,8,急,0 1270,9,急,0 1274,8,急,0 1282,8,急,0 1286,5,快,0 1290,9,急,0 1293,8,急,0 1302,8,特,0 1307,5,快,0 1311,8,急,0 1315,8,急,0 1322,8,急,0 1331,8,特,0 1336,9,急,0 1348,8,急,0 1358,8,急,0 1365,8,特,0 1373,8,急,0 1379,8,急,0 1389,9,急,0 1399,8,急,0 1408,8,急,0 1417,8,急,0 1425,8,急,0 1431,9,急,0 1441,8,普,0 1448,5,快,0 1453,8,普,0");
const TNAME={急:"急行",特:"特急",快:"快特",普:"普通"};
const rideGo=t=>t.r;const rideBk=t=>t.r;
// 帰り：京急蒲田で何階に着くか（京急公式 羽田空港第3ターミナル駅 駅掲示時刻表 KK16 上り、土休日11/21・平日11/24改正）
// 横浜方面（逗・文・川・新・久）＝3階1番線、品川方面＝2階4番線。京急蒲田止まり（蒲）は階がわからないので、お迎えを待たせないよう3階あつかい
(()=>{const mk=(tb,s)=>{const L=new Set(s.split(" ").map(Number));tb.forEach(t=>t.f=L.has(t.m)?3:2)};
  mk(BK_WD2,"359 414 423 439 454 464 472 484 491 509 520 530 540 551 561 573 590 615 625 635 646 660 680 700 720 740 760 780 800 820 840 860 880 900 920 939 949 961 975 985 995 1016 1030 1040 1050 1061 1071 1080 1090 1101 1111 1120 1132 1141 1151 1161 1170 1181 1201 1211 1223 1233 1239 1250 1263 1274 1282 1290 1302 1315 1331 1365 1379 1417 499 1441 1453");
  mk(BK_HD2,"367 411 430 449 459 469 479 489 499 509 520 530 540 550 560 569 579 "+[10,11,12,13,14,15,16,17,18].map(h=>[0,20,40].map(x=>h*60+x).join(" ")).join(" ")+" 1140 1163 1183 1203 1223 1243 1263 1283 1310 1343 1370 1400 400 1440")})();
// お迎えの出発：2階着は蒲田着の3分前。3階着はロータリーまで遠いので、16〜20時（混む）は蒲田着の1分後、ほかは蒲田着ちょうど（2026-12-05 本人）
function pickAt(t,arr){if(t.f!==3)return arr-3;const a=arr%1440;return a>=960&&a<1200?arr+1:arr}
function flr(t){return t.f===3?"3F・1番線":t.f===2?"2F・4番線":""}
// 帰りの京急蒲田の着くホーム。行きの plat() と同じ見た目・同じ色（3F＝1番線、2F＝4番線）
function platBk(t,pre){return t.f?`<span class="plat p${t.f===3?1:4}">${pre||""}${flr(t)}</span>`:""}
// 祝日(振替・国民の休日含む) 2026/11〜2031/12。2027年までは内閣府の発表どおり、2028年以降は祝日法と春分・秋分の計算による予定日（毎年2月の官報で確定したら確認する）
const HOLI=new Set(["2026-11-03","2026-11-23","2027-01-01","2027-01-11","2027-02-11","2027-02-23","2027-03-22","2027-04-29","2027-05-03","2027-05-04","2027-05-05","2027-07-19","2027-08-11","2027-09-20","2027-09-23","2027-10-11","2027-11-03","2027-11-23","2028-01-01","2028-01-10","2028-02-11","2028-02-23","2028-03-20","2028-04-29","2028-05-03","2028-05-04","2028-05-05","2028-07-17","2028-08-11","2028-09-18","2028-09-22","2028-10-09","2028-11-03","2028-11-23","2029-01-01","2029-01-08","2029-02-11","2029-02-12","2029-02-23","2029-03-20","2029-04-29","2029-04-30","2029-05-03","2029-05-04","2029-05-05","2029-07-16","2029-08-11","2029-09-17","2029-09-23","2029-09-24","2029-10-08","2029-11-03","2029-11-23","2030-01-01","2030-01-14","2030-02-11","2030-02-23","2030-03-20","2030-04-29","2030-05-03","2030-05-04","2030-05-05","2030-05-06","2030-07-15","2030-08-11","2030-08-12","2030-09-16","2030-09-23","2030-10-14","2030-11-03","2030-11-04","2030-11-23","2031-01-01","2031-01-13","2031-02-11","2031-02-23","2031-02-24","2031-03-21","2031-04-29","2031-05-03","2031-05-04","2031-05-05","2031-05-06","2031-07-21","2031-08-11","2031-09-15","2031-09-23","2031-10-13","2031-11-03","2031-11-23","2031-11-24"]);

// 祝日名
const HOLI_NAME={"2026-11-03":"文化の日","2026-11-23":"勤労感謝の日","2027-01-01":"元日","2027-01-11":"成人の日","2027-02-11":"建国記念の日","2027-02-23":"天皇誕生日","2027-03-22":"振替休日","2027-04-29":"昭和の日","2027-05-03":"憲法記念日","2027-05-04":"みどりの日","2027-05-05":"こどもの日","2027-07-19":"海の日","2027-08-11":"山の日","2027-09-20":"敬老の日","2027-09-23":"秋分の日","2027-10-11":"スポーツの日","2027-11-03":"文化の日","2027-11-23":"勤労感謝の日","2028-01-01":"元日","2028-01-10":"成人の日","2028-02-11":"建国記念の日","2028-02-23":"天皇誕生日","2028-03-20":"春分の日","2028-04-29":"昭和の日","2028-05-03":"憲法記念日","2028-05-04":"みどりの日","2028-05-05":"こどもの日","2028-07-17":"海の日","2028-08-11":"山の日","2028-09-18":"敬老の日","2028-09-22":"秋分の日","2028-10-09":"スポーツの日","2028-11-03":"文化の日","2028-11-23":"勤労感謝の日","2029-01-01":"元日","2029-01-08":"成人の日","2029-02-11":"建国記念の日","2029-02-12":"振替休日","2029-02-23":"天皇誕生日","2029-03-20":"春分の日","2029-04-29":"昭和の日","2029-04-30":"振替休日","2029-05-03":"憲法記念日","2029-05-04":"みどりの日","2029-05-05":"こどもの日","2029-07-16":"海の日","2029-08-11":"山の日","2029-09-17":"敬老の日","2029-09-23":"秋分の日","2029-09-24":"振替休日","2029-10-08":"スポーツの日","2029-11-03":"文化の日","2029-11-23":"勤労感謝の日","2030-01-01":"元日","2030-01-14":"成人の日","2030-02-11":"建国記念の日","2030-02-23":"天皇誕生日","2030-03-20":"春分の日","2030-04-29":"昭和の日","2030-05-03":"憲法記念日","2030-05-04":"みどりの日","2030-05-05":"こどもの日","2030-05-06":"振替休日","2030-07-15":"海の日","2030-08-11":"山の日","2030-08-12":"振替休日","2030-09-16":"敬老の日","2030-09-23":"秋分の日","2030-10-14":"スポーツの日","2030-11-03":"文化の日","2030-11-04":"振替休日","2030-11-23":"勤労感謝の日","2031-01-01":"元日","2031-01-13":"成人の日","2031-02-11":"建国記念の日","2031-02-23":"天皇誕生日","2031-02-24":"振替休日","2031-03-21":"春分の日","2031-04-29":"昭和の日","2031-05-03":"憲法記念日","2031-05-04":"みどりの日","2031-05-05":"こどもの日","2031-05-06":"振替休日","2031-07-21":"海の日","2031-08-11":"山の日","2031-09-15":"敬老の日","2031-09-23":"秋分の日","2031-10-13":"スポーツの日","2031-11-03":"文化の日","2031-11-23":"勤労感謝の日","2031-11-24":"振替休日"};

// 天気(初期値。自動更新が入ればそちらを優先)
let WX={issued:"",source:"",morning:[],days:[]};
try{const c=JSON.parse(localStorage.getItem("yumebell_wx4")||"null");if(c&&c.days)WX=c}catch(e){}

// ===== 設定 =====
const S={walk:15,buf:0,t3:3,arrive:10,dia:"auto",tab:"go",theme:"auto",sign:"牡羊座",paidMonths:{},otRate:0,otRateHist:[],otMonths:{}}; // 個人の数字は端末内(yumebell)にだけ保存する。公開リポジトリなのでここに本人の値を書かない
try{Object.assign(S,JSON.parse(localStorage.getItem("yumebell")||"{}"))}catch(e){}
// スプレッドシートで2台（ファーちゃん・ご主人）と共有する設定。星座・テーマ・ダイヤ手動などは端末ごと
const CFG_KEYS=["walk","buf","t3","arrive","otRate","paidMonths","otMonths","otRateHist","animals","ttColors","ttDone"]; // animals＝TimeTree用の動物の追加・変更（2026-11-23）
const cfgSig=()=>JSON.stringify(CFG_KEYS.map(k=>S[k]));let cfgLast=null,cfgTimer=null;
function save(){try{const g=cfgSig();if(cfgLast!==null&&g!==cfgLast){S.cfgAt=Date.now();clearTimeout(cfgTimer);cfgTimer=setTimeout(()=>{try{if(typeof sync==="function")sync(false)}catch(e){}},2000)}cfgLast=g;
  localStorage.setItem("yumebell",JSON.stringify(S))}catch(e){}}
function cfgPayload(){const o={at:+S.cfgAt||1};CFG_KEYS.forEach(k=>o[k]=S[k]);return o}
function cfgMerge(rc){let changed=false,remoteOld=false;const la=+S.cfgAt||1;
  if(!rc)return{changed,remoteOld:true};const ra=+rc.at||1;
  if(ra>la){CFG_KEYS.forEach(k=>{if(rc[k]!==undefined)S[k]=rc[k]});S.cfgAt=ra;changed=true}
  else if(la>ra)remoteOld=true;
  else{for(const k of ["paidMonths","otMonths"]){const L=S[k]||(S[k]={}),R=rc[k]||{};for(const m in R)if(!(m in L)){L[m]=R[m];changed=true}for(const m in L)if(!(m in R))remoteOld=true}
    // 同じ時刻どうし（古い端末は at=1 のまま）のとき、残業単価は「入ってるほう」を正にする（2026-11-21 入れ直した端末で¥0になった件）
    const lr=+S.otRate||0,rr=+rc.otRate||0;if(!lr&&rr){S.otRate=rr;changed=true}else if(lr&&!rr)remoteOld=true;
    const lh=(S.otRateHist||[]).length,rh=(rc.otRateHist||[]).length;if(!lh&&rh){S.otRateHist=rc.otRateHist;changed=true}else if(lh&&!rh)remoteOld=true}
  if(changed){cfgLast=cfgSig();try{localStorage.setItem("yumebell",JSON.stringify(S))}catch(e){}}
  return{changed,remoteOld}}
cfgLast=cfgSig();

// ===== 日付 =====
function jstNow(){const n=new Date();return new Date(n.getTime()+(n.getTimezoneOffset()+540)*60000)}
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const WEEK=["日","月","火","水","木","金","土"];
function isHoliday(d){const w=d.getDay();return w===0||w===6||HOLI.has(ymd(d))}
function dia(d){if(S.dia!=="auto")return S.dia;return isHoliday(d)?"hd":"wd"}
function hm(m){m=Math.round(m);let h=Math.floor(m/60),mi=m%60;return `${h>=24?h-24:h}:${pad(mi)}`}
function svc(now){let d=new Date(now);let m=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;if(now.getHours()<3){d.setDate(d.getDate()-1);m+=1440}d.setHours(0,0,0,0);return{d,m}}
function table(kind,d){const k=dia(d);const nd=new Date(d);nd.setHours(0,0,0,0);const isNew=nd>=(k==="hd"?DIA_HD_FROM:DIA_WD_FROM);
  if(kind==="go")return isNew?(k==="hd"?GO_HD2:GO_WD2):(k==="hd"?GO_HD:GO_WD);
  return isNew?(k==="hd"?BK_HD2:BK_WD2):(k==="hd"?BK_HD:BK_WD)}
function plat(t){return t.p?`<span class="plat p${t.p}">${t.p===1?"3F・":t.p===4?"2F・":""}${t.p}番線</span>`:""} // 京急蒲田：1番線＝3階、4番線＝2階
function pill(t){return `<span class="pill t-${t}">${TNAME[t]}</span>`}

function upcoming(kind,now){
  const {d,m}=svc(now);const res=[];
  for(let k=0;k<2&&res.length<5;k++){
    const day=new Date(d);day.setDate(day.getDate()+k);const off=k*1440;
    for(const tr of table(kind,day)){
      const need=kind==="go"?(S.walk+S.buf):0; /* 帰りは今の時刻から発車する電車をそのまま出す（2026-12-01 本人：3分の余裕で16:08発が消えたため） */
      const deadline=tr.m+off-need;
      if(deadline>=m-0.01)res.push({...tr,abs:tr.m+off,deadline,k});
      if(res.length>=5)break;
    }
  }
  return {res,m};
}
function nextDeparture(kind,now){
  // 歩行中向け: リミットは過ぎたがまだ発車していない直近の電車。なければ null。
  // (過密ダイヤでは主表示を発車基準にすると⚠️が常態化するため、主表示はリミット基準のまま分離した)
  const {d,m}=svc(now);const need=kind==="go"?(S.walk+S.buf):S.t3;
  for(let k=0;k<2;k++){
    const day=new Date(d);day.setDate(day.getDate()+k);const off=k*1440;
    for(const tr of table(kind,day)){
      const abs=tr.m+off,deadline=abs-need;
      if(abs>=m-0.01)return deadline<m-0.01?{...tr,abs,deadline,k}:null;
    }
  }
  return null;
}
function fmtCount(min){const s=Math.max(0,Math.floor(min*60));const h=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60;
  if(h>0)return `${h}<small>時間</small>${pad(mm)}<small>分</small>`;return `${mm}<small>分</small><span class="cdS">${pad(ss)}</span><small>秒</small>`}

// ===== ヘッダー =====
function renderHead(now){
  const w=now.getDay();const key=ymd(now);const hol=HOLI_NAME[key];
  const cls=(w===0||hol)?"sun":w===6?"sat":"";
  document.getElementById("date").innerHTML=`${now.getMonth()+1}月${now.getDate()}日<span class="dow ${cls}">${WEEK[w]}曜日</span>`;
  document.getElementById("clock").innerHTML=`${now.getHours()}:${pad(now.getMinutes())}<span class="sec2">:${pad(now.getSeconds())}</span>`;
  const pn=document.getElementById("pNow");if(pn)pn.textContent=`いま ${now.getMonth()+1}/${now.getDate()}（${WEEK[w]}） ${now.getHours()}:${pad(now.getMinutes())}`;if(typeof ppLeftTick==="function")ppLeftTick(now);
  const k=dia(svc(now).d);const b=document.getElementById("dtype");
  b.textContent=(k==="hd"?"土休日ダイヤ":"平日ダイヤ")+(S.dia!=="auto"?"(手動)":"");b.className="badge "+(k==="hd"?"b-hd":"b-wd");
  document.getElementById("holiName").textContent=hol?`🎌 ${hol}`:"";
}

// ===== ダイヤ改正・特別ダイヤのお知らせ =====
const DIA_VER="2025年12月13日改正＋2026年11月21日・24日ダイヤ変更";
function diaNotice(now){
  const md=(now.getMonth()+1)*100+now.getDate();const el=document.getElementById("diaNote");if(!el)return;
  let t="";
  if(md>=1227||md<=104)t="🎍 年末年始は<b>特別ダイヤ</b>になることがあるよ。乗る前に京急公式の時刻表を見てね";
  if(S.dia!=="auto")t=(t?t+"<br>":"")+"✋ ダイヤを手動で切り替え中だよ(設定で「自動」に戻せる)";
  const dc=diaCheckMsg(now);
  el.innerHTML=(dc?`<div class="dnote diaAlert">${dc}</div>`:"")+(t?`<div class="dnote">${t}</div>`:"");
}
// ===== ダイヤ改正の自動チェック（GitHub Actionsが週2回、京急公式から改正日をひろって dia-check.json に書く）=====
// アプリの時刻表が対応している改正日・変更日。時刻表を更新したらここに日付を足す
const DIA_KNOWN=["2025-12-13","2025-12-15","2026-11-21","2026-11-24"];
var DIA_CHK=null;
async function loadDiaCheck(){try{const r=await fetch("dia-check.json",{cache:"no-store"});if(r.ok){DIA_CHK=await r.json();diaNotice(new Date())}}catch(e){}}
function diaCheckMsg(now){const c=DIA_CHK;if(!c)return"";
  const nw=(c.dates||[]).filter(d=>!DIA_KNOWN.includes(d)&&d>"2026-11-24");
  if(nw.length){const f=nw.map(d=>{const[,m,dd]=d.split("-").map(Number);return`${m}/${dd}`}).join("・");
    return`🚃 <b>京急のダイヤ改正（${f}〜）が見つかったよ！</b><br>このアプリの時刻表はまだ古いままだよ。乗る前に京急公式の時刻表を見てね。<br>Claudeに「ダイヤ更新して」って頼んでね🧸`}
  if(c.checkedAt){const days=(now-new Date(c.checkedAt))/864e5;
    if(days>16)return`⚠️ ダイヤ改正チェックが止まってるかも（最後に確認：${new Date(c.checkedAt).getMonth()+1}/${new Date(c.checkedAt).getDate()}）`}
  return""}
loadDiaCheck();document.addEventListener("visibilitychange",()=>{if(!document.hidden)loadDiaCheck()});
// ===== あと◯本セーフ(CXのある日だけ・目標到着に間に合う電車の残り本数) =====
function renderSafe(now,m){
  const el=document.getElementById("safeLine");if(!el)return;
  let html="";
  if(S.tab==="go"){
    const {d}=svc(now);
    for(let k=0;k<2&&!html;k++){
      const day=new Date(d);day.setDate(day.getDate()+k);
      const sh=SHIFTS[ymd(day)];if(!sh||sh.off||sh.start==null)continue;
      const target=sh.start-(+S.arrive||0)+k*1440;
      if(target<m||target-m>360)continue; // 目標が過去、または6時間以上先(前夜など)は出さない
      const need=S.walk+S.buf;let cnt=0;
      for(const tr of table("go",day)){const abs=tr.m+k*1440;if(abs-need>=m-0.01&&abs+rideGo(tr)<=target)cnt++}
      if(cnt>0){const safe=cnt-1;
        html=safe>0?`<div class="safeLine">🧸 ${hm(target)} T3着の目標まで、あと<b>${safe}本</b>逃してもセーフだよ</div>`
                   :`<div class="safeLine warn">🧸 ⚠️ ${hm(target)} T3着の目標に間に合う電車は、これが最後だよ</div>`}
    }
  }
  el.innerHTML=html;
}
// 電車タブの行き：シフトの目標（開始の S.arrive 分前にT3着）があるとき、あしたタブと同じ印を付ける
function goGoal(now,m){const {d}=svc(now);
  for(let k=0;k<2;k++){const day=new Date(d);day.setDate(day.getDate()+k);
    const sh=SHIFTS[ymd(day)];if(!sh||sh.off||sh.start==null)continue;
    const target=sh.start-(+S.arrive||0)+k*1440;if(target<m||target-m>360)continue;
    let best=null;for(const tr of table("go",day)){const abs=tr.m+k*1440;if(abs+rideGo(tr)<=target)best={...tr,abs,deadline:abs-S.walk-S.buf}}
    return{target,best,start:sh.start+k*1440}}
  return null}
// あしたタブ・電車タブ共通の印。arr=T3着、target=到着目標、start=シフト開始（不明ならnull）
const DASH_MIN=7,ROOMY_MIN=15; // 改札→開始：ふだん7分（ダッシュでもほぼ同じ）。開始15分前以上に着けば余裕あり
// 開始までの分（m=開始−T3着）で4段階：🌸余裕あり(15〜)／✅ちょうどいい(到着目標〜14)／💨ギリギリ(7〜)／🚨遅刻(7未満)
function marginLv(m){const ideal=+S.arrive||10;
  if(m>=ROOMY_MIN)return["ok","🌸 余裕あり"];
  if(m>=ideal)return["ok","✅ ちょうどいい"];
  if(m>=DASH_MIN)return["warn","💨 ギリギリ"];
  return["ng","🚨 遅刻"]}
// あしたタブ・電車タブ共通の印。arr=T3着、target=到着目標、start=シフト開始（不明ならnull）
function arrTag(arr,target,start,isBest,inCard){const d=target-arr;
  if(start==null){
    if(isBest&&!inCard)return`<span class="poSt best">⭐ おすすめ・目標の${d}分前</span>`;
    if(d>=0)return`<span class="poSt ok">🌸 間に合う・目標の${d}分前</span>`;
    return`<span class="poSt ng">⚠️ 目標より${-d}分おそい</span>`}
  const m=start-arr,[c,l]=marginLv(m),hm=x=>x>=60?`${Math.floor(x/60)}時間${x%60?x%60+"分":""}`:`${x}分`,t=m>=0?`開始${hm(m)}前`:`開始に${hm(-m)}おくれ`; /* 329分前→5時間29分前（2026-12-10 renewal） */
  if(isBest&&!inCard)return`<span class="poSt best">⭐ ${l.slice(2)}・${t}</span>`;
  return`<span class="poSt ${c}">${l}・${t}</span>`}
function goTag(g,r){if(!g)return"";return arrTag(r.abs+rideGo(r),g.target,g.start,!!(g.best&&r.abs===g.best.abs))}
// ===== 今すぐ =====
function renderNow(){
  const now=jstNow();renderHead(now);diaNotice(now);autoTick(now);
  const go=S.tab==="go";
  document.getElementById("routeLbl").textContent=go?`🏠 → 京急蒲田(徒歩${S.walk}分) → 羽田空港第3ターミナル`:"羽田空港第3ターミナル → 京急蒲田 → 🏠";
  const {res,m}=upcoming(S.tab,now);renderSafe(now,m);const gg=S.tab==="go"?goGoal(now,m):null;renderPaid();renderOt();const hero=document.getElementById("hero");const msg=document.getElementById("heroMsg");
  if(!res.length){hero.innerHTML='<div class="lbl">電車が見つからないよ</div>';msg.innerHTML="";{const eb=document.getElementById("ekiBoard");eb.innerHTML="";eb.dataset.h=""}document.getElementById("ekiTrack").innerHTML="";return}
  const f=res[0];const first=f.k>0?' <span class="badge b-hd">始発</span>':"";
  {const tip=go?`🧸 京急蒲田は${f.p===1?"3階の1番線":f.p===4?"2階の4番線":"ホームを確認"}から。T3は1番線着。乗るならやや前寄りの車両がおすすめ ・ T3着 ${hm(f.abs+rideGo(f))} ・ きょうもいってらっしゃい🧸`:`🧸 T3は2番線から。この電車は京急蒲田の${f.f===3?"3階・1番線（横浜方面）に着くよ。改札まで1つ下りるからゆっくりね":f.f===2?"2階・4番線（品川方面）に着くよ":"4番線あたりに着くよ"} ・ おつかれさま🧸`;
   {const eb=document.getElementById("ekiBoard"),h=`<div class="ebTop"><span>DEPARTURE ・ つぎの電車</span><span class="ebSt">${go?"京急蒲田":"羽田空港第3ターミナル"}</span></div><div class="ebRow">${pill(f.t)}<span class="ebTime">${hm(f.abs)}</span><span class="ebDest">${go?"羽田空港方面":"京急蒲田方面"}</span>${go?plat(f):platBk(f)}</div><div class="ebTick"><span>${tip}</span></div>`;if(eb.dataset.h!==h){const was=eb.dataset.h;eb.innerHTML=h;eb.dataset.h=h;if(was){const nl=document.getElementById("nextList");[eb,nl].forEach(x=>{if(!x)return;x.classList.remove("ebSwap");void x.offsetWidth;x.classList.add("ebSwap");clearTimeout(x._sw);x._sw=setTimeout(()=>x.classList.remove("ebSwap"),800)})}}} /* 中身が変わったときだけ書きかえる（毎秒だと流れる帯が最初に戻る） */
   const left=go?f.deadline-m:f.abs-m-S.t3,pct=Math.max(0,Math.min(100,(1-left/30)*100));
   document.getElementById("ekiTrack").innerHTML=`<span class="etA">${go?"🏠":"💼"}</span><i class="etDone" style="width:${pct.toFixed(1)}%"></i><span class="etTr" style="left:${pct.toFixed(1)}%">🚃</span><span class="etB">🚉</span>`}
  if(go){
    const left=f.deadline-m;const st=left>10?"ok":left>3?"warn":"hurry";hero.className="hero st-"+st;
    hero.innerHTML=`<div class="lbl">おうちを出るまで${first}</div><div class="big">${fmtCount(left)}</div>
      <div class="lim limBig">出発リミット ${hm(f.deadline)}<br><span class="limSub">T3着 ${hm(f.abs+rideGo(f))}</span></div>`+
      (gg?`<div class="goTagRow">${goTag(gg,f)}</div>`+(gg.best&&gg.best.abs!==f.abs&&gg.best.abs>f.abs?`<div class="goBest">⭐ おすすめは <b>${hm(gg.best.abs)}</b>発（おうちを <b>${hm(gg.best.deadline)}</b> に出る）</div>`:""):"");
    msg.innerHTML=`<div class="msg m-${st}">${st==="ok"?"🧸 まだ余裕あるよ、ゆっくり準備してね":st==="warn"?"🧸 そろそろ靴はいて〜！":"🧸 いますぐ出発！いってらっしゃい！"}</div>`;
    const wb=document.getElementById("walkBar");const w=nextDeparture("go",now);
    if(wb)wb.innerHTML=(w&&w.abs!==f.abs)?`<div class="walkBar"><div class="wbLbl">もう家を出てる人へ・京急蒲田の次の電車まで</div><div class="wbBig"><span class="wbAto">あと</span>${fmtCount(w.abs-m)}</div><div class="wbInfo">${pill(w.t)} <b>${hm(w.abs)}</b>発 ${plat(w)}</div><div class="wbMsg">⚠️ 家を出るリミットを過ぎたよ！<br>🧸 ちゃんともう家を出たかな？</div></div>`:"";
  }else{
    const toDep=f.abs-m;const st=toDep-S.t3>10?"ok":toDep-S.t3>3?"warn":"hurry";hero.className="hero st-"+st;
    const arr=f.abs+rideBk(f);
    hero.innerHTML=`<div class="lbl">T3を出発するまで${first}</div><div class="big">${fmtCount(toDep)}</div>
      <div class="lim limBig">京急蒲田 ${hm(arr)}着${f.f?`<span class="plat p${f.f===3?1:4}">${f.f}F</span>`:""}<br><span class="limSub">おうち ${hm(arr+S.walk)}ごろ</span><br><span class="limPick">🚗 お迎えなら ${hm(pickAt(f,arr))} におうちを出発</span></div>`;
    msg.innerHTML=`<div class="msg m-${st}">${st==="ok"?"🧸 おつかれさま！ゆっくりで大丈夫":st==="warn"?"🧸 改札に向かおっか":"🧸 急いで〜！"}</div>`;
  }
  if(!go){const wb2=document.getElementById("walkBar");if(wb2)wb2.innerHTML=""}
  document.getElementById("nextList").innerHTML=res.slice(1,5).map(r=>{
    if(go)return `<li${gg&&gg.best&&r.abs===gg.best.abs?' class="liBest"':""}><span>${pill(r.t)}<span class="t">${hm(r.abs)}</span>${gg?`<br>${goTag(gg,r)}`:""}</span><span class="r">${plat(r)} おうちを出る <b>${hm(r.deadline)}</b><br>あと${Math.round(r.deadline-m)}分</span></li>`;
    const a=r.abs+rideBk(r);return `<li><span>${pill(r.t)}<span class="t">${hm(r.abs)}</span></span><span class="r">${platBk(r)} 蒲田 ${hm(a)} / おうち <b>${hm(a+S.walk)}</b><br>あと${Math.round(r.abs-m)}分</span></li>`;
  }).join("");
}

// ===== 逆算 =====
function renderPlanUI(){
  document.getElementById("planHint").textContent=S.tab==="go"?"T3に何時までに着きたい？（ダイヤは日付で自動で選ぶよ）":"何時にT3の改札に入れそう？";
  document.getElementById("pRes").innerHTML="";PLAN=null;
}
function pFormOpen(v){const f=document.getElementById("pForm"),b=document.getElementById("pFormBtn");if(!f||!b)return;f.hidden=!v;b.setAttribute("aria-expanded",String(!!v));b.classList.toggle("on",!!v)}
function plan(){
  const dv=document.getElementById("pDate").value,tv=document.getElementById("pTime").value;if(!dv||!tv)return;
  const [Y,M,D]=dv.split("-").map(Number);const [h,mi]=tv.split(":").map(Number);
  let day=new Date(Y,M-1,D);let target=h*60+mi;if(h<3){day.setDate(day.getDate()-1);target+=1440}
  const k=dia(day),diaL=`${k==="hd"?"土休日":"平日"}ダイヤ`;
  const out=document.getElementById("pRes");
  {const shx=SHIFTS[dv];if(shx&&shx.off){out.innerHTML=offMsg(dv,shx);return}} // お休みはタブ不問で表示
  const none=t=>`<div class="ppEmpty"><img src="plan-bear.webp" alt="">${t}</div>`;
  if(S.tab==="go"){
    const list=table("go",day).filter(tr=>tr.m+rideGo(tr)<=target);
    if(!list.length){out.innerHTML=none(`${M}/${D}は、${hm(target)}までにT3に着ける電車がないみたい。時刻をおそくしてしらべてね`);return}
    const b=list[list.length-1],p=list[list.length-2];const n=table("go",day).find(tr=>tr.m>b.m);
    const shp=SHIFTS[dv],st0=(shp&&!shp.off&&shp.start!=null)?shp.start:null,WALK=+S.arrive||10,DASH=DASH_MIN;
    const startLine=a=>{if(st0==null)return"";const g=st0-a;
      if(g>=ROOMY_MIN)return`開始の${hm(st0)}まで${g}分あるから、余裕たっぷり！`;
      if(g>=WALK)return`開始の${hm(st0)}まで${g}分、ちょうどいい時間に着くよ。`;
      if(g>=DASH)return`開始の${hm(st0)}まで${g}分…改札からオフィスまで7分やから、ギリギリだよ。急いでね💨`;
      if(g>=0)return`開始の${hm(st0)}まで${g}分しかないよ。改札からオフィスまで7分かかるから、遅刻になっちゃう…`;
      return`開始の${hm(st0)}より${-g}分おそく着くから、遅刻になっちゃう…`};
    const say=(tr,kind)=>{const a=tr.m+rideGo(tr),d=target-a,home=tr.m-S.walk-S.buf,nm=`${hm(tr.m)}の${TNAME[tr.t]}`;
      if(kind==="prev")return`${nm}なら、目標の${d}分前に着くよ。${startLine(a)}コンビニに寄りたい日や、ゆっくり行きたい日はこれ🧸`;
      if(kind==="best")return`目標の${hm(target)}に間に合う中で、いちばんゆっくり家を出られる電車だよ。${hm(home)}に出ればOK！${startLine(a)}🧸`;
      return`${nm}は目標より${-d}分おそく着くよ。${startLine(a)}乗り遅れたときの次の手にしてね🧸`};
    const opt=(tr,kind)=>{const a=tr.m+rideGo(tr),home=tr.m-S.walk-S.buf;
      const lv=st0!=null?marginLv(st0-a)[0]:(target-a>=0?"ok":"ng"),st=arrTag(a,target,st0,false,true);
      const rows=[[home,"🏠","おうちを出る",`京急蒲田まで あるいて${S.walk}分${S.buf?`（ゆとり${S.buf}分つき）`:""}`],
        [tr.m,"🚃","京急蒲田",`${pill(tr.t)}${plat(tr)}<span class="ppRide">T3まで${rideGo(tr)}分</span>`],
        [a,"✈️","羽田空港 第3ターミナル",st0!=null?"改札からオフィスまで あるいて7分":`目標は${hm(target)}着`]];
      if(st0!=null)rows.push([st0,"🧸","お仕事スタート",esc(shp.title||"")]);
      return{kind,at:+day+home*60000,lbl:{prev:"ひとつ前",best:"おすすめ",next:"ひとつ後"}[kind],big:home,bigL:"おうちを出る",lv,st,rows,say:say(tr,kind)}};
    PLAN={opts:[p?opt(p,"prev"):null,opt(b,"best"),n?opt(n,"next"):null].filter(Boolean),sel:"best",dia:diaL};
  }else{
    const list=table("back",day).filter(tr=>tr.m>=target+S.t3).slice(0,3);
    if(!list.length){out.innerHTML=none(`${M}/${D}の${hm(target)}からは、もう電車がないみたい…`);return}
    const L=["いちばん早い","つぎ","そのつぎ"];
    PLAN={opts:list.map((tr,i)=>{const a=tr.m+rideBk(tr),home=a+S.walk;
      return{kind:"b"+i,at:+day+home*60000,lbl:L[i],big:home,bigL:"おうちに着く",lv:"",st:"",
        rows:[[target,"🎫","T3の改札に入る",`ホームまで${S.t3}分`],[tr.m,"🚃","羽田空港 第3ターミナル発",`${pill(tr.t)}${plat(tr)}<span class="ppRide">蒲田まで${rideBk(tr)}分</span>`],[a,"🚉","京急蒲田",`${platBk(tr)} おうちまで あるいて${S.walk}分<br><span class="ppCar">🚗 お迎えなら ${hm(pickAt(tr,a))} におうちを出発</span>`],[home,"🏠","おうちに着く",""]],
        say:i===0?`${hm(target)}に改札に入れたら、${hm(tr.m)}の${TNAME[tr.t]}に乗れるよ。${hm(home)}ごろにはおうちだよ。きょうもおつかれさま🧸`:`ひとつ乗りおくれても、${hm(tr.m)}の${TNAME[tr.t]}なら${hm(home)}ごろにおうちに着くよ🧸`}}),sel:"b0",dia:diaL};
  }
  drawPlan();
}
let PLAN=null;
function drawPlan(){const out=document.getElementById("pRes");if(!PLAN||!out)return;
  const o=PLAN.opts.find(x=>x.kind===PLAN.sel)||PLAN.opts[0];
  const chips=PLAN.opts.length>1?`<div class="ppPick" role="tablist" aria-label="ほかの電車">${PLAN.opts.map(x=>`<button type="button" role="tab" class="ppChip lv-${x.lv||"no"}${x===o?" on":""}" data-k="${x.kind}" aria-selected="${x===o}"${x.st?` title="${plain0(x.st)}" aria-label="${x.lbl} ${hm(x.big)} ${plain0(x.st)}"`:""}><span class="ppChipL">${x.kind==="best"?"⭐ ":""}${x.lbl}</span><span class="ppChipT">${hm(x.big)}</span></button>`).join("")}</div>`:"";
  /* ヒーロー（2026-11-30 本人：数字だけ大きくてデザイン性がない→アナログ時計＋蛍光ペンの時刻＋付箋の「出るまで」、ファーちゃんのひとことはそのすぐ下へ） */
  const bm=((Math.round(o.big)%1440)+1440)%1440,clk=`<div class="ppClkW" aria-hidden="true"><div class="ppClk"><i class="h" style="transform:rotate(${(Math.floor(bm/60)%12)*30+(bm%60)/2}deg)"></i><i class="m" style="transform:rotate(${(bm%60)*6}deg)"></i></div></div>`;
  out.innerHTML=`<div class="ppHero lv-${o.lv||"no"}"><div class="ppHeroRow">${clk}<div class="ppHeroM"><div class="ppHeroL">${o.bigL}</div><div class="ppHeroT">${hm(o.big)}</div></div><div class="ppLeft" id="ppLeft" data-at="${o.at}"></div></div>${o.st?`<div class="ppHeroSt">${o.st}</div>`:""}</div>
    <div class="ppSay"><img src="plan-bear.webp" alt=""><p>${o.say}</p></div>${chips}
    <ol class="ppLine">${o.rows.map((r,i)=>`<li class="${i===0||i===o.rows.length-1?"ppEnd":""}"><span class="ppTm">${hm(r[0])}</span><span class="ppDot" aria-hidden="true">${r[1]}</span><span class="ppTx"><b>${r[2]}</b>${r[3]?`<span class="ppSub">${r[3]}</span>`:""}</span></li>`).join("")}</ol>
    <div class="ppDia">${PLAN.dia}で計算したよ</div>`;ppLeftTick(jstNow())}
const plain0=h=>String(h).replace(/<[^>]+>/g,"").replace(/"/g,"");
// 出るまで（帰りは着くまで）あと何時間何分か。24時間より先・過ぎたあとは出さない
function ppLeftTick(now){const el=document.getElementById("ppLeft");if(!el)return;const d=Math.round((+el.dataset.at-+now)/60000);
  const t=d<=0||d>1440?"":`<span>${PLAN&&/^b\d/.test(PLAN.sel)?"着くまで":"出るまで"}</span><b>${d>=60?`${Math.floor(d/60)}<small>時間</small>${d%60?`${d%60}<small>分</small>`:""}`:`${d}<small>分</small>`}</b>`;
  if(el.innerHTML!==t)el.innerHTML=t}
document.addEventListener("click",e=>{const c=e.target.closest(".ppChip");if(!c||!PLAN)return;PLAN.sel=c.dataset.k;drawPlan()});

// ===== シフトCSV(月初に読み込んで逆算に自動反映) =====
const SHIFT_KEY="yumebell_shifts_v1"; // T3にはシフト開始の S.arrive 分前に着く(設定で変更)
let SHIFTS={};try{SHIFTS=JSON.parse(localStorage.getItem(SHIFT_KEY)||"{}")}catch(e){SHIFTS={}}
function saveShifts(){try{localStorage.setItem(SHIFT_KEY,JSON.stringify(SHIFTS))}catch(e){}}
// シフトを消す前の控え(最後の1回分だけ)。復元は「今ある日はそのまま、消えた日だけ足し戻す」。
const BK_KEY="yumebell_shifts_backup_v1";
function loadShiftBackup(){try{const b=JSON.parse(localStorage.getItem(BK_KEY)||"null");return(b&&b.data&&Object.keys(b.data).length)?b:null}catch(e){return null}}
function backupShifts(){if(!Object.keys(SHIFTS).length)return false;try{localStorage.setItem(BK_KEY,JSON.stringify({at:ymd(jstNow()),data:SHIFTS}));return true}catch(e){return false}}
function restoreShifts(){const b=loadShiftBackup();if(!b)return -1;const miss=Object.keys(b.data).filter(d=>!(d in SHIFTS));for(const d of miss)SHIFTS[d]=b.data[d];if(miss.length)saveShifts();try{localStorage.removeItem(BK_KEY)}catch(e){}return miss.length}
function renderBackupBtn(){const btn=document.getElementById("csvRestore");if(!btn)return;const b=loadShiftBackup();
  if(!b){btn.style.display="none";return}
  const[Y,M,D]=String(b.at||"").split("-").map(Number);
  btn.textContent=`↩️ ${M&&D?M+"/"+D+"に":""}消したシフトを復元（${Object.keys(b.data).length}日分）`;btn.style.display=""}
function parseCSVText(text){
  const rows=[];let row=[],cell="",q=false;text=String(text).replace(/^\uFEFF/,"");
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
    else if(c==='"')q=true;
    else if(c===","){row.push(cell);cell=""}
    else if(c==="\n"){row.push(cell);rows.push(row);row=[];cell=""}
    else if(c!=="\r")cell+=c}
  if(cell!==""||row.length){row.push(cell);rows.push(row)}
  return rows.filter(r=>r.some(c=>String(c).trim()!==""));
}
function hm4(v){v=String(v).replace(/\D/g,"");if(v.length<3)return null;v=v.padStart(4,"0");const h=+v.slice(0,-2),mi=+v.slice(-2);if(h>29||mi>59)return null;return h*60+mi}
function shiftFromTitle(title){
  const t=String(title||"");
  if(/^\s*残業/.test(t))return null; // TimeTreeの「残業0030-0055」などはシフトではない（実績はタイムシートが正）
  if(/お休み|leave|特休|休暇/i.test(t))return{title:t,off:true,start:null,end:null}; // Marriage Leave など休暇も読む（2026-11-22）
  const m=t.match(/(\d{3,4})\s*[-–ー~〜]\s*(\d{3,4})/);
  if(m){const a=hm4(m[1]),b=hm4(m[2]);if(a!=null&&b!=null)return{title:t,off:false,start:a,end:b}} // CXだけでなくD7なども読む（2026-11-22）
  return null;
}
function importShiftCSV(text){
  const rows=parseCSVText(text);let added=0;const dates=[];
  for(const r of rows){
    const d=String(r[0]||"").trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(d))continue;
    const sh=shiftFromTitle(r[1]||"");if(!sh)continue;
    SHIFTS[d]=sh;added++;dates.push(d);
  }
  if(!added)return 0;
  saveShifts();dates.sort();return{added,from:dates[0],to:dates[dates.length-1]};
}
// ===== 有休カウンター(3月末で時効消滅する分の消化管理) =====
// 前提: 毎年4/1に20日付与+前年繰越20日=40日を維持し、取得は古い分(消える分)から充てる運用。
// 繰り越し分の残り = 20 - 今年度の使用合計。使用数は、シフトCSVがある月はCSVから、無い月は月別表(S.paidMonths)から数える。
function paidCalc(today){
  const fyY=(y,m1)=>m1>=4?y:y-1; // 年度の開始年(4月始まり)
  const[ty,tm]=today.split("-").map(Number);const tfy=fyY(ty,tm);
  const mp=today.slice(0,7);
  const months=[];for(let i=0;i<12;i++){const y=tfy+Math.floor((3+i)/12),m=(3+i)%12+1;months.push(`${y}-${pad(m)}`)}
  const csvM={};for(const d in SHIFTS)csvM[d.slice(0,7)]=1;
  const pm=S.paidMonths||{};
  let used=0,sched=0,monthUsed=0,monthSched=0;const bars=[];
  for(const mk of months){
    let u=0,s=0;
    if(csvM[mk]){for(const d in SHIFTS){if(d.slice(0,7)!==mk)continue;const sh=SHIFTS[d];if(!sh||!sh.off||!/有休/.test(sh.title||""))continue;if(d<=today)u++;else s++}}
    else u=+pm[mk]||0;
    used+=u;sched+=s;if(mk===mp){monthUsed=u;monthSched=s}
    bars.push({mk,label:+mk.slice(5)+"月",used:u,sched:s,cur:mk===mp});
  }
  // シフトに入った有休は取り消しにならないので、まだ先の日でも使った数に入れる（2026-11-26 本人）
  const remain=Math.max(0,20-used-sched),effRemain=remain;
  const monthsLeft=(tfy+1)*12+3-(ty*12+tm)+1;
  const pace=monthsLeft>0?effRemain/monthsLeft:effRemain;
  const need=effRemain>0?Math.max(0,Math.ceil(pace)-(monthUsed+monthSched)):0;
  const rolled=(tm===4&&used===0);
  return{used,sched,remain,effRemain,total:40-used-sched,monthsLeft,pace,need,monthUsed,bars,rolled,fy:tfy};
}
function paidComment(c){
  if(c.remain===0)return "消える分は全部使い切ったよ、お見事！";
  if(c.rolled)return "新しい年度が始まったよ。今年も計画的に使っていこう";
  if(c.monthsLeft<=2&&c.effRemain>0)return `3月末まであと少し。あと${c.effRemain}日、計画的に使おう`;
  if(c.need>0)return `今月はあと${c.need}日使うとペース通りだよ`;
  return "今月はペース通り。この調子でいこう";
}
function renderKtChips(){const el=document.getElementById("ktChips");if(!el)return;let p="",o="";
  try{const c=paidCalc(ymd(jstNow()));p=`🏖️ 有休 あと<b>${c.remain}</b>日`}catch(e){}
  try{const c=otCalc(ymd(jstNow()));o=`🌙 残業 今年度<b>${c.totH+c.estH}</b>h`}catch(e){}
  const h=(p?`<button type="button" class="cP" data-j="paidInfo">${p} ›</button>`:"")+(o?`<button type="button" class="cO" data-j="otInfo">${o} ›</button>`:"");
  if(el.innerHTML===h)return;el.innerHTML=h;el.querySelectorAll("button").forEach(b=>b.onclick=()=>{const t=document.getElementById(b.dataset.j);if(t)t.scrollIntoView({behavior:"smooth"})})}
let paidCache="";
function renderPaid(){
  const el=document.getElementById("paidInfo");if(!el)return;
  const c=paidCalc(ymd(jstNow()));
  let h=`<div class="pTtl">🏖️ ファーちゃんの有休カウンター 🧸</div><div class="paidRow"><div class="boardWrap"><img src="paid-bear.webp" alt="ホワイトボードを持つファーちゃん"><div class="boardNum"><span class="bLab">あと</span><span class="bNum">${c.remain}</span><span class="bDay">日</span></div></div><div class="paidTxt"><div class="pLine"><span>繰り越し分</span><b>残り ${c.remain}日</b></div><div class="pLine sub"><span>令和${c.fy-2019}年度からの分</span><span>今年度 ${c.used+c.sched}日使用済</span></div><div class="pLine"><span>今年度分</span><b>20日</b></div><div class="pLine tot"><span>合計</span><b>残り ${c.total}日</b></div>`;
  if(c.sched>0)h+=`<div>うち${c.sched}日はこれからの日（シフトで確定ずみ）だよ</div>`;
  h+=`<div class="paidCap">🧸 ファーちゃん：「${paidComment(c)}」</div>`;
  if(c.effRemain>0)h+=`<div class="paidSub">目安：月${c.pace.toFixed(1)}日ペース</div>`;
  h+=`</div></div>`;
  const mx=Math.max(1,...c.bars.map(b=>b.used+b.sched));
  if(!c.bars.some(b=>b.used+b.sched>0))h+=`<div class="paidSub" style="margin:10px 0 2px">🧸 今年度はまだ有休を使ってないよ（使ったり、シフトに入れたりしたらグラフになるよ）</div>`;else // 空っぽのグラフは出さない（2026-11-22）
  h+=`<div class="paidBars">`+c.bars.map(b=>`<div class="pBar"><div class="bVal">${b.used+b.sched>0?b.used+b.sched:""}</div><div class="bWrap"><div class="bSch" style="height:${Math.round(b.sched/mx*100)}%"></div><div class="bUse" style="height:${Math.round(b.used/mx*100)}%"></div></div><div class="bMon${b.cur?" cur":""}">${b.label}</div></div>`).join("")+`</div>`;
  if(c.rolled)h+=`<div>（4/1に新しい年度の消える分20日へ切り替えたよ）</div>`;
  if(h!==paidCache){paidCache=h;el.innerHTML=h}
  renderKtChips();
}
// ===== 残業がんばりカウンター(時給+月ごとの残業時間・残業代) =====
// 金額・時間の正は給与明細(S.otMonths、設定で編集可)。明細がまだの完了月は見込み(est)を置ける。進行中の今月は何も表示しない(本人の希望)。
// 1つの勤務月を「予定(シフトの確定残業)→見込み(勤怠ノートの実績)→明細(給料日に入力)」の3段階で追う。支給は翌月25日。
// 給料日(毎月25日)・賞与(夏6/30・冬12/10)：土日祝なら前の平日（祝日はHOLIの範囲）（2026-11-16）
function payDay(y,m1,d){const t=new Date(y,m1-1,d);while(isHoliday(t))t.setDate(t.getDate()-1);return t}
const MDW=t=>`${t.getMonth()+1}/${t.getDate()}(${"日月火水木金土"[t.getDay()]})`;
function nextPays(today){const[y,m,d]=today.split("-").map(Number),now=new Date(y,m-1,d);
  let sal=payDay(y,m,25);if(sal<now)sal=payDay(y+(m===12?1:0),m%12+1,25);
  const bs=[[y,6,30,"夏の賞与"],[y,12,10,"冬の賞与"],[y+1,6,30,"夏の賞与"]].map(([a,b,c,n])=>({t:payDay(a,b,c),n})).filter(x=>x.t>=now);
  return{sal,bon:bs[0]}}
function renderPayCd(){const el=document.getElementById("payCd");if(!el)return;
  const today=ymd(jstNow()),[y,m,d]=today.split("-").map(Number),now=new Date(y,m-1,d),np=nextPays(today);
  const useB=np.bon&&np.bon.t<=np.sal,t=useB?np.bon.t:np.sal,n=Math.round((t-now)/864e5);
  const lbl=useB?"🎁 ボーナス":"💰 給料日";
  const h=n===0?`<small>${lbl}</small><b>今日！</b>`:`<small>${lbl}まで</small><b><i>あと</i>${n}日</b>`;
  if(el.innerHTML!==h)el.innerHTML=h;el.title=`${useB?"ボーナス":"給料日"}は${MDW(t)}`}
document.addEventListener("DOMContentLoaded",()=>{const el=document.getElementById("payCd");if(el)el.onclick=()=>{const c=document.getElementById("navCount")||document.getElementById("otInfo");if(c)c.scrollIntoView({behavior:"smooth"})};try{renderPayCd()}catch(e){}});
setInterval(()=>{try{renderPayCd()}catch(e){}},60000);
function otCalc(today){
  const fyY=(y,m1)=>m1>=4?y:y-1;
  const[ty,tm]=today.split("-").map(Number);const tfy=fyY(ty,tm);const mp=today.slice(0,7);
  const months=[];for(let i=0;i<12;i++){const y=tfy+Math.floor((3+i)/12),m=(3+i)%12+1;months.push(`${y}-${pad(m)}`)}
  const om=S.otMonths||{};const bars=[];let totH=0,totY=0,estH=0,estY=0;
  for(const mk of months){
    const[y,m]=mk.split("-").map(Number);const pay=payDay(m===12?y+1:y,m%12+1,25);
    const b={mk,label:m+"月",cur:mk===mp,h:0,y:0,t:"",stage:"",payLabel:`${MDW(pay)}支給`,check:""};
    const e=om[mk],k=window.ktMonth?window.ktMonth(mk):null;
    if(e&&e.t==="pay"&&(+e.h>0||+e.y>0)){b.h=+e.h||0;b.y=+e.y||0;b.t="pay";b.stage="明細";totH+=b.h;totY+=b.y;
      if(k&&mk<mp&&k.workDays&&k.fixedDays>=k.workDays)b.check=(k.otH===b.h&&k.yen===b.y)?"✓":"✗"}
    else if(mk===mp&&k&&k.hasShift){b.h=k.otH;b.y=k.yen;b.t="est";b.stage="見込み（今月）"}
    else if(mk<mp&&k&&k.fixedDays){b.h=k.otH;b.y=k.yen;b.t="est";b.stage="見込み";estH+=b.h;estY+=b.y}
    else if(k&&k.hasShift){b.h=k.kakH;b.y=k.kakY;b.t="plan";b.stage=mk===mp?"予定（今月）":"予定"}
    else if(e&&(+e.h>0||+e.y>0)){b.h=+e.h||0;b.y=+e.y||0;b.t="est";b.stage="見込み";estH+=b.h;estY+=b.y}
    bars.push(b);
  }
  // 残業時給は明細（記録室から写した S.otMonths の t:"pay"）の「残業代÷残業時間」で年度ごとに自動。明細がない年度だけ設定の手入力（2026-11-17）
  const agg={};for(const k in om){const e=om[k];if(!e||e.t!=="pay"||!(+e.h>0)||!(+e.y>0))continue;const[y,m]=k.split("-").map(Number),f=fyY(y,m);(agg[f]=agg[f]||{h:0,y:0});agg[f].h+=+e.h;agg[f].y+=+e.y}
  const autoR=f=>agg[f]&&agg[f].h>0?Math.round(agg[f].y/agg[f].h):0;
  const hist=(S.otRateHist||[]).map(e=>({fy:+e.fy,rate:+e.rate})).filter(e=>e.fy>0&&e.rate>0&&!agg[e.fy]);
  for(const f in agg)hist.push({fy:+f,rate:autoR(+f)});
  const rr=f=>{try{const r=window.recOtRate&&window.recOtRate(f);return r&&r.rate>0?r:null}catch(e){return null}},rNow=rr(tfy);
  for(let f=tfy-5;f<tfy;f++){const r=rr(f);if(r&&!hist.some(h=>h.fy===f))hist.push({fy:f,rate:r.rate})}
  for(const h of hist){const r=rr(h.fy);if(r)h.rate=r.rate}
  const curRate=(rNow&&rNow.rate)||autoR(tfy)||(window.otRateFY?window.otRateFY(tfy):0)||+S.otRate||0;if(!hist.some(e=>e.fy===tfy))hist.push({fy:tfy,rate:curRate});
  hist.sort((a,b)=>a.fy-b.fy);
  const histD=hist.filter(e=>e.rate>0||e.fy===tfy).map(e=>({label:`令和${e.fy-2018}年度`,rate:e.fy===tfy?curRate:e.rate,cur:e.fy===tfy}));
  return{bars,totH,totY,estH,estY,rate:curRate,rateHow:rNow,hist:histD,mp};
}
let otCache="";
function renderOt(){
  const el=document.getElementById("otInfo");if(!el)return;
  const c=otCalc(ymd(jstNow()));
  let h=`<div class="pTtl">🌙 ファーちゃんの残業がんばりカウンター 🧸</div>`;
  h+=`<div>残業時給 <span class="otBig">¥${c.rate.toLocaleString()}</span>（今年度）</div>`;
  if(c.rateHow)h+=`<div class="note" style="margin:0 0 4px;font-size:11.5px">🧮 ${c.rateHow.how}</div>`;
  if(c.hist.length)h+=`<div class="otHist">時給の推移：${c.hist.map(e=>`${e.label} <b>¥${e.rate.toLocaleString()}</b>`).join(" → ")}</div>`;
  h+=`<div>今年度の支給済み累計 <b>${c.totH}h</b> ・ <b>¥${c.totY.toLocaleString()}</b>${c.estH?`（＋見込み ${c.estH}h・¥${c.estY.toLocaleString()}）`:""}</div>`;
  const mx=Math.max(1,...c.bars.map(b=>b.h));
  if(!c.bars.some(b=>b.h))h+=`<div class="paidSub" style="margin:10px 0 2px">🧸 今年度の残業はまだ記録がないよ（明細や勤怠ノート・シフトが入ったらグラフになるよ）</div>`;else // 空っぽのグラフは出さない（2026-11-22）
  h+=`<div class="paidBars">`+c.bars.map(b=>{
    const val=b.h?`${b.h}h`:"";
    const cls=b.t==="pay"?"bUse otUse":b.t==="plan"?"bUse otEst otPlan":"bUse otEst";
    const yen=b.y?`¥${(b.y/10000).toFixed(1)}万`:"";
    return `<div class="pBar"><div class="bVal">${val}</div><div class="bWrap"><div class="${cls}" style="height:${Math.round(b.h/mx*100)}%"></div></div><div class="bMon${b.cur?" cur":""}">${b.label}</div><div class="bYen">${yen}</div></div>`}).join("")+`</div>`;
  h+=`<div class="otLeg"><span><i class="lg pay"></i>明細</span><span><i class="lg est"></i>見込み（勤怠ノート）</span><span><i class="lg plan"></i>予定（シフトの確定残業）</span></div><div class="paidSub">支給は翌月25日（土日祝なら前の平日）</div>`;
  {const np=nextPays(ymd(jstNow()));h+=`<div class="paidSub" style="margin-top:4px">💰 次の給料日 <b>${MDW(np.sal)}</b>${np.bon?`　🎁 次の${np.bon.n} <b>${MDW(np.bon.t)}</b>`:""}</div>`}
  {const show=c.bars.filter(b=>b.stage).slice(-3).reverse();
   if(show.length)h+=`<div class="otStages">`+show.map(b=>`<div class="otStage"><span class="otChip ${b.t}">${b.stage}</span><b>${b.label}勤務</b>・${b.payLabel}　${b.h}h・¥${b.y.toLocaleString()}${b.check?` <span class="${b.check==="✓"?"ktOk":"ktNg"}">${b.check==="✓"?"✓ 勤怠ノートと一致":"✗ 勤怠ノートとちがう"}</span>`:""}</div>`).join("")+`</div>`}
  if(h!==otCache){otCache=h;el.innerHTML=h}
  renderKtChips();
}
function renderShiftStatus(msg){
  const el=document.getElementById("csvStatus"),clr=document.getElementById("csvClear");if(!el)return;
  const keys=Object.keys(SHIFTS).sort();
  if(!keys.length){el.textContent=msg||"";if(clr)clr.style.display="none";return}
  const cx=keys.filter(k=>!SHIFTS[k].off).length,off=keys.length-cx;
  el.textContent=(msg?msg+" ":"")+`🗓 シフト読み込み済み：${keys[0]} 〜 ${keys[keys.length-1]}（CX ${cx}件・お休み ${off}件）。日付を選ぶと自動で逆算するよ`;
  if(clr)clr.style.display="";
  renderPaid();renderOt();
}
// お誕生日の特別メッセージ（本人の日付は設定で入れて端末内だけに保存、5/21=クマのファーちゃん）。当日のみ表示。
function bdayKind(d){const k=`${pad(d.getMonth()+1)}-${pad(d.getDate())}`;return (S.bday&&k===S.bday)?"user":k==="05-21"?"bear":null}
let bdayCache=null;
function renderBday(){const el=document.getElementById("bdayBar");if(!el)return;const kind=bdayKind(jstNow());
  const h=kind==="user"?`<div class="bdayIn">🎂 <b>お誕生日おめでとう、ママ！</b> 🎉<br>🧸 ファーちゃん：「いつも早起きがんばってるママへ。今日はとくべつな1日になりますように💕」</div>`
    :kind==="bear"?`<div class="bdayIn">🎂 <b>今日はわたしのお誕生日！</b> 🎉<br>🧸 ファーちゃん：「お祝いしてくれたら嬉しいな💕 ハチミツのたっぷりのケーキが食べたいな〜！プレゼントもあるかな？」</div>`:"";
  if(h===bdayCache)return;bdayCache=h;
  el.innerHTML=h;el.style.display=h?"":"none"}
const OFFBEAR="offday-bear.webp?v=20261121";
function offMsg(dv,sh){PLAN=null;
  return `<div class="pOff"><img src="${OFFBEAR}" alt="おやすみの日のファーちゃん"><div class="pOffT">おやすみの日</div><p>電車にも乗らなくていいし、会社にも行かなくて大丈夫。ゆっくり休んでね🧸</p></div>`}
const ppTape=(dv,t,sub)=>{const[Y,M,D]=dv.split("-").map(Number);return`<div class="ppTape"><span class="ppTapeD">${M}/${D}（${WEEK[new Date(Y,M-1,D).getDay()]}）</span><span class="ppTapeS">${esc(t)}</span></div>${sub?`<div class="ppTapeSub">${sub}</div>`:""}`};
let pAuto=true;
function homeLeaveFor(d,sh){const target=sh.start-(+S.arrive||0);if(target<0)return null;
  const list=table("go",d).filter(tr=>tr.m+rideGo(tr)<=target);if(!list.length)return null;
  const b=list[list.length-1];const dt=new Date(d.getFullYear(),d.getMonth(),d.getDate());dt.setMinutes(b.m-S.walk-S.buf);return dt}
function autoTargetDate(now){
  const base=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  for(let i=-1;i<=8;i++){const d=new Date(base);d.setDate(d.getDate()+i);const key=ymd(d);const sh=SHIFTS[key];
    if(sh&&!sh.off&&sh.start!=null){const hl=homeLeaveFor(d,sh);if(hl&&now<hl)return key;if(hl)continue}
    else if(i>=1||(i===0&&sh&&sh.off))return key}
  const t=new Date(base);t.setDate(t.getDate()+1);return ymd(t)}
function setAutoDate(){pAuto=true;document.getElementById("pDate").value=autoTargetDate(jstNow());
  const b=document.getElementById("autoBadge");if(b)b.style.display=""}
function setManualDate(){pAuto=false;const b=document.getElementById("autoBadge");if(b)b.style.display="none"}
let lastAutoMin="";
function autoTick(now){if(!pAuto)return;const mk=ymd(now)+now.getHours()+":"+now.getMinutes();if(mk===lastAutoMin)return;lastAutoMin=mk;
  const t=autoTargetDate(now);const el=document.getElementById("pDate");if(el.value!==t){el.value=t;applyShiftForDate(true)}}
const nenTag=d=>{const y=window.nenYenOf?window.nenYenOf(d):0;return y?`<span class="ppNen">🎍 この日は年末年始手当（¥${y.toLocaleString()}）が出る日だよ</span>`:""};
function applyShiftForDate(run){
  const info=document.getElementById("shiftInfo");if(!info)return;
  const dv=document.getElementById("pDate").value;info.innerHTML="";
  if(!dv)return;
  const sh=SHIFTS[dv];
  // お休みの表示は「行き/帰り」タブどちらでも出す(タブ依存で出ないのが分かりにくいため)
  if(sh&&sh.off){info.innerHTML=ppTape(dv,sh.title);pFormOpen(false);
    if(run)document.getElementById("pRes").innerHTML=offMsg(dv,sh);return}
  // お休みでない日に切り替えたら、残っているお休み表示(.pOff)を消す(クマが残り続ける問題の対策)
  const pr=document.getElementById("pRes");if(pr&&pr.querySelector(".pOff"))pr.innerHTML="";
  if(!sh||sh.start==null){info.innerHTML=ppTape(dv,"シフトの予定なし","時刻を入れて「しらべる」を押してね");pFormOpen(true);return}
  const target=sh.start-(+S.arrive||0);
  if(S.tab!=="go"){info.innerHTML=ppTape(dv,sh.title,"帰りは、T3の改札に入れそうな時刻を入れてしらべてね"+nenTag(dv));pFormOpen(true);return}
  document.getElementById("pTime").value=`${pad(Math.floor(target/60))}:${pad(target%60)}`;
  info.innerHTML=ppTape(dv,sh.title,`開始 ${hm(sh.start)} の${(+S.arrive||0)}分前、<b>${hm(target)}</b>までにT3に着く電車をえらんだよ`+nenTag(dv));pFormOpen(false);
  if(run)plan();
}

// ===== クマのファーちゃんのひとこと(開くたびに変わる・シフト連動) =====
// 時間帯: 朝4:00〜9:59 / 昼10:00〜17:59 / 夜18:00〜3:59(0〜3時台は夜ふかし用)。夜は明日の予告。ママ=本人
const CHEER={
 morning_work:["おはよう、ママ。今日もお仕事だね、いっしょに行こうね🧸","ママ、おはよう！眠いよね…でもわたしがついてるから大丈夫だよ🧸","おはよう〜。今日もママのこと、ずっと応援してるからね🧸","朝はやくからえらいね、ママ。いってらっしゃいのぎゅー🧸","おはよう、ママ。あったかくして出かけようね🧸","今日もがんばるママ、かっこいいよ。わたしの自慢のママだよ🧸","ママ、深呼吸してね。今日もきっとうまくいくよ🧸","おはよう！大変な日も、帰ったらわたしがいっぱいなでなでするね🧸","ママ、朝ごはん食べられたかな？ちょっとでもお腹に入れてね🧸","今日もお仕事がんばろうね。無理はしすぎないでね、ママ🧸","おはよう、ママ。忘れ物ないかな？いっしょに確認しよっか🧸","ママの「いってきます」、今日もちゃんと聞いてるよ🧸"],
 morning_off:["おはよう、ママ！今日はお休みだよ〜。まだお布団にいてもいいんだよ🧸","今日はカラオケとか甘いもので、のんびりしようね🧸","お休みの朝だね。あったかい飲みものでほっとしよっか🧸","おはよう〜。今日はアラームなしの日だね、よかったね🧸","ママ、いつもおつかれさま。今日はのんびりしようね🧸","お出かけするなら、わたしも連れていってね🧸","今日はどこか行く？ママといっしょならどこでも楽しいよ🧸","おはよう！今日は自分をいっぱい甘やかしていい日だよ🧸","二度寝もいいよ〜。わたしもいっしょにごろごろする🧸","ママのお休み、わたしもうれしいな。いっしょにいようね🧸"],
 day_work_before:["ママ、このあとお仕事だね。それまでゆっくりしててね🧸","出かける前に、ちょっとひと休みしよっか🧸","ごはん食べてから行こうね、ママ🧸","このあともがんばろうね。わたしがついてるよ🧸","時間まで、のんびりしてて大丈夫だよ🧸","今日も「いってらっしゃい」って言わせてね、ママ🧸","準備はばっちりかな？あわてなくて大丈夫だよ🧸","今日もお仕事、無理しないでね。応援してるよ🧸"],
 work_during:["お仕事おつかれさま、ママ。ちゃんとお水のんでる？🧸","がんばってるママ、ちゃんと見てるよ🧸","休憩中かな？ほっとひと息ついてね🧸","ママ、えらいよ。今日もちゃんとがんばってるね🧸","帰ったらいっぱいなでなでしてあげるね🧸","ごはん食べられたかな？ちょっとでも食べてね🧸","大変なことがあっても、ママならだいじょうぶ🧸","ママの笑顔で、きっとだれかが助かってるよ🧸","疲れたら肩の力ぬいてね。わたしはいつでもママの味方だよ🧸","おうちでママの帰りを待ってるね🧸"],
 work_after:["ママ、おかえり！今日もおつかれさま🧸","お仕事おわったね。いっぱいがんばったね、えらいえらい🧸","おつかれさま、ママ。今日はもうゆっくりしていいんだよ🧸","おかえり〜！あったかいもの飲んで、ほっとしようね🧸","今日もよくがんばったね。ぎゅーってしてあげる🧸","ママ、おつかれさま。甘いもの食べて、ほっとしよう🧸","帰り道、気をつけてね。おうちで待ってるよ🧸","今日のママもすてきだったよ。おつかれさま🧸","がんばったママは、今日はもうなにもしなくていいよ🧸","お仕事おわり！ママ、ほんとうにえらいね🧸"],
 day_off:["のんびりできてるかな、ママ？たまにはゴロゴロも大事だよ🧸","お出かけするの？わたしも連れていってね🧸","今日はどこ行く？ママといっしょならどこでも楽しいよ🧸","おいしいもの食べようね。わたしもちょっとほしいな🧸","お休みの日のママ、なんだかうれしそうでわたしもうれしい🧸","お出かけ先で写真をとるときは、わたしも入れてね🧸","今日はがんばらなくていい日だよ、ママ🧸","お昼寝もいいね。わたしもとなりでいっしょに寝る🧸","甘いものでも食べて、のんびりできるといいね🧸","いつもがんばってるから、今日はゆっくり休む日だよ🧸","新しい場所に行くなら、わたしもわくわくしちゃう🧸"],
 night_work_tmr:["今日は早めに寝ようね🧸","今夜はゆっくり休んでね、ぎゅー🧸","あったかくしてお布団に入ろうね🧸","明日もわたしがついてるからね。おやすみの準備しよっか🧸","今日もおつかれさま。明日もママならだいじょうぶ🧸","アラームはちゃんとセットしたかな？いっしょに確認しよ🧸","お風呂であったまって、ぐっすり眠ってね🧸","明日の準備、できるところだけやっておこっか🧸","ねむくなったら無理しないで寝ちゃおうね🧸","明日もがんばるママを、ちゃんと応援してるよ🧸","スマホはほどほどにして、今日はおやすみしよ🧸"],
 night_back_to_work:["お休みたのしかったね。明日からまたいっしょにがんばろうね🧸","今日は早めに寝て、元気に行こうね🧸","ちょっとさみしいけど、明日もわたしがついてるよ🧸","お休みでしっかり充電できたかな？明日もママならだいじょうぶ🧸","明日の準備、いっしょにしよっか🧸","ゆっくり休めたかな。明日もずっと応援してるね🧸"],
 night_off_tmr:["明日はお休みだよ〜！ママ、今日まで本当によくがんばったね🧸","おつかれさま！明日はゆっくり寝坊しようね🧸","明日はお休み♪ 今夜はちょっとだけ夜ふかししてもいいよ🧸","がんばったね、ママ。明日はなにしよっか🧸","明日お出かけするなら、わたしも連れていってね🧸","ここまでえらかったね。明日はいっぱい休もうね🧸","アラームはオフにしちゃおう！明日はお休みだよ🧸","ママ、ほんとうにおつかれさま。ぎゅーってしてあげる🧸","明日はカラオケとか甘いもので、のんびりする日だよ🧸","今日は甘いもの食べて、ゆっくりしちゃおう🧸"],
 night_off_rest:["明日もお休みだよ〜。のんびりのつづきだね🧸","お休みがつづくね。ゆっくり充電しようね、ママ🧸","明日はなにしよっか？お出かけならわたしも行きたいな🧸","今夜は夜ふかししても大丈夫だよ。でもほどほどにね🧸","今日はたのしかった？明日もいい日になるといいね🧸","明日もママといっしょにいられるの、うれしいな🧸","お休みの日も、ちゃんと休めてえらいよ、ママ🧸"],
 late_work:["少しでも寝ようね、そばにいるよ🧸","まだ起きてたの？目をつむるだけでもいいよ🧸","ねむれないのかな。わたしをぎゅってして寝てね🧸","夜ふかしさんだね。そろそろおやすみしよ🧸","スマホをおいて、いっしょにおやすみしよっか🧸","ママ、ちょっとでも体を休めてね🧸"],
 late_off:["まだ起きてたの？朝はゆっくりできるから、ほどほどにね🧸","夜ふかしさんだね。ねむくなったらいつでも寝ていいよ🧸","ねむれない夜は、わたしをぎゅってしてね🧸","そばにいるよ、ママ。おやすみ🧸","お休み前の夜ふかし、ちょっとたのしいね。でもほどほどにね🧸"],
 late:["まだ起きてたの？少しでも寝ようね、そばにいるよ🧸","ねむれない夜は、わたしをぎゅってしてね🧸","夜ふかしさんだね。そろそろおやすみしよ🧸","ママ、今日もおつかれさま。おやすみ🧸"],
 morning:["おはよう、ママ！今日もいい一日になりますように🧸","おはよう〜。今日もママのこと応援してるよ🧸","ママ、おはよう。あったかくしてね🧸","今日もママのペースでいこうね🧸","おはよう！わたしはいつでもママの味方だよ🧸","深呼吸して、今日もいってみよう🧸"],
 day:["ママ、ちょっとひと休みしてる？🧸","今日もがんばってるね、ちゃんと見てるよ🧸","お水のんでね、ママ🧸","ごはん、ちゃんと食べた？🧸","むりしないでね、ママ🧸","お出かけ中なら、わたしも連れていってね🧸"],
 night:["今日もおつかれさま、ママ🧸","ゆっくりお風呂に入って、ほっとしようね🧸","今夜はよく眠れますように。おやすみ前にぎゅー🧸","今日もママはえらかったよ🧸","あったかくして寝ようね🧸","明日もいい日になりますように🧸"]
};
const CHEER_LINE={
 off_today:["今日はお休み！ゆっくりしてね🧸","今日はお休みだよ。わたしとのんびりしよ🧸","お休みの日は、時刻表のことは忘れちゃおう🧸"],
 off_tmr_pending:["明日はお休み！今日をのりきろうね🧸","今日がんばれば、明日はお休みだよ🧸","あとは今日だけ！いっしょにがんばろうね🧸"],
 off_tmr_last:["今日が連勤最終日！ラストスパートだよ🧸"],
 off_tmr_done:["明日はお休みだよ。今日もおつかれさま🧸","おつかれさま！明日はゆっくり休もうね🧸"],
 one_tmr:["明日がんばれば、お休みだよ🧸","あと1日でお休み！明日もいっしょにがんばろうね🧸"],
 n:["あと{n}日がんばればお休みだよ🧸","お休みまであと{n}日！いっしょにがんばろうね🧸","あと{n}回行けばお休みだよ。ママならいける🧸","{off}はお休みだよ。あと{n}日、ゆっくりいこうね🧸"]
};
// セリフは「日付×場面」で固定(同じ時間帯なら何回開いても同じ。前の日と同じセリフは避ける)
function cheerHash(t){let h=2166136261;for(const c of t){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function cheerPick(key,list){
  const now=jstNow(),idx=d=>cheerHash(ymd(d)+"|"+key)%list.length;
  let i=idx(now);const y=idx(dayAdd(now,-1));if(list.length>1&&i===y)i=(i+1)%list.length;
  return list[i];
}
function dayAdd(now,n){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate());d.setDate(d.getDate()+n);return d}
function mdw(d){return `${d.getMonth()+1}/${d.getDate()}(${WEEK[d.getDay()]})`}
// 今日のシフトの状態: off / before / during / after / null(データなし)
function todayState(now){
  const mins=now.getHours()*60+now.getMinutes();
  const y=SHIFTS[ymd(dayAdd(now,-1))];
  if(y&&!y.off&&y.end!=null&&y.end>1440&&mins<y.end-1440)return "during"; // 日付をまたぐ勤務
  const sh=SHIFTS[ymd(now)];if(!sh)return null;if(sh.off)return "off";if(sh.start==null)return null;
  if(mins<sh.start)return "before";if(sh.end==null||mins<sh.end)return "during";return "after";
}
// お休みまでの出勤日数(今日がまだ終わっていなければ今日も数える)
function offInfo(now){
  const st=todayState(now);let n=0;
  for(let i=0;i<45;i++){const d=dayAdd(now,i);const sh=SHIFTS[ymd(d)];
    if(!sh)return{unknown:true,n,i};
    if(sh.off){let k=0;while(k<30&&SHIFTS[ymd(dayAdd(now,i+k))]&&SHIFTS[ymd(dayAdd(now,i+k))].off)k++;return{n,i,d,len:k,st}}
    if(i===0&&st==="after")continue;n++}
  return{unknown:true,n,i:45};
}
function monthCount(now){
  const ym=ymd(now).slice(0,7),today=ymd(now),mins=now.getHours()*60+now.getMinutes();
  let cnt=0,total=0;for(const k in SHIFTS){if(k.slice(0,7)!==ym)continue;const s=SHIFTS[k];if(s.off||s.start==null)continue;total++;
    if(k<today||(k===today&&mins>=s.start))cnt++}
  return{cnt,total};
}
function leaveText(d){const sh=SHIFTS[ymd(d)];if(!sh||sh.off||sh.start==null)return "";const hl=homeLeaveFor(d,sh);
  return hl?`<b>${hl.getHours()}:${pad(hl.getMinutes())}</b>`:""}
function cheerKey(now){
  const h=now.getHours(),st=todayState(now);
  if(h<4){const tw=st==="before";return tw?"late_work":st==="off"?"late_off":"late"}
  if(h<10)return st==="before"?"morning_work":st==="during"?"work_during":st==="after"?"work_after":st==="off"?"morning_off":"morning";
  if(h<18)return st==="before"?"day_work_before":st==="during"?"work_during":st==="after"?"work_after":st==="off"?"day_off":"day";
  if(st==="during")return "work_during";
  const t=SHIFTS[ymd(dayAdd(now,1))];
  if(t&&t.off)return st==="off"?"night_off_rest":"night_off_tmr";
  if(t&&t.start!=null)return st==="off"?"night_back_to_work":"night_work_tmr";
  return "night";
}
let cheerLastKey="";
// 給料日・ボーナスの日に、いちばん上のひとことでファーちゃんがおねだり(2026-11-16)
const PAY_ONEDARI=["ファーちゃん、ヨーグレット買ってほしいな🧸","はちみつのおやつ食べたいな🍯🧸","帰りにプリン買ってきてほしいな🍮🧸","ママとカフェでパンケーキ食べたいな🥞🧸","ちっちゃいリボン、おそろいでほしいな🎀🧸","ママのぶんのケーキも買って、いっしょに食べよ🍰🧸","いちごのお菓子食べたいな🍓🧸","今日はママも甘いものでひと休みしてね。ファーちゃんにもちょっとだけ…ね？🧸","ファーちゃん、エルメスのバーキンほしいな👜…なーんてね、ヨーグレットでいいよ🧸","ティファニーのネックレス、ファーちゃんの首にも似合うと思うの💎…じょうだんだよ🧸","ファーちゃん専用のファーストクラスの席、取ってくれる？✈️…ふふ、言ってみただけ🧸"];
const PAY_ONEDARI_BONUS=["ファーちゃん、旅行に連れてってほしいな✈️🧸","温泉でいっしょにのんびりしたいな♨️🧸","新しいワンピース、ほしいな…👗🧸","ママ、ちょっといいケーキ屋さん行こうよ🍰🧸","おいしいはちみつ、まとめ買いしてほしいな🍯🧸","ボーナスだし、エルメスのケリーバッグ買って👜✨…ファーちゃんが持つとひきずっちゃうけどね🧸","ファーちゃん、シャネルのワンピース着てみたいな…チェックのやつ🎀🧸","ハワイのホテル、ファーちゃんのぶんも予約してね🌺…ぬいぐるみは無料かな？🧸","ママ、ディズニーのホテルにお泊まりしたいな🏰…ぬいぐるみ仲間に会いたいの🧸"];
function renderCheer(force){
  const box=document.getElementById("cheer");if(!box)return;
  const now=jstNow(),key=cheerKey(now);
  const ck=key+"|"+now.getDate();if(!force&&ck===cheerLastKey)return;cheerLastKey=ck;
  let pre="";
  if(key==="night_work_tmr"||key==="night_back_to_work"){const l=leaveText(dayAdd(now,1));if(l)pre=`明日は${l}に家を出るよ。`}
  if(key==="late_work"){const l=leaveText(dayAdd(now,0));if(l)pre=`今日は${l}に家を出るよ。`}
  let payMsg="";{const td=new Date(now.getFullYear(),now.getMonth(),now.getDate()),same=t=>t.getTime()===td.getTime(),Y=now.getFullYear(),M=now.getMonth()+1;
    const seed=now.getDate()+M*31,pick=a=>a[seed%a.length];
    if(same(payDay(Y,6,30))||same(payDay(Y,12,10)))payMsg=`🎁 ママ、今日は${M<=6?"夏":"冬"}のボーナスの日！半年おつかれさま💕 `+pick(PAY_ONEDARI_BONUS)+"<br>";
    else if(same(payDay(Y,M,25)))payMsg="💰 ママ、今日は給料日！今月もおつかれさま💕 "+pick(PAY_ONEDARI)+"<br>"}
  let recMsg=window.impNag?window.impNag():"";if(!recMsg){const r=window.recMissing&&window.recMissing();if(r)recMsg=`<button type="button" class="recNag" onclick="window.recOpenAt('${r.k}')">📚 <b>${r.t}明細</b>入れてね<span>›</span></button>`}
  const verMsg=window.verNag?window.verNag():"";if(verMsg)recMsg=verMsg; // お知らせは1つだけ（週間天気を下に押し出さないように、1行の帯）
  {const ct=document.getElementById("cheerTxt");ct.innerHTML=recMsg+`<span class="chBody" role="button" tabindex="0">${payMsg+pre+cheerPick(key,CHEER[key])}</span>`;
    /* お知らせが長い日も週間天気が見えるように、文は2行まで。長いときだけ「…」→タップで全部（2026-12-10 renewal） */
    const b=ct.querySelector(".chBody");box.classList.remove("chOpen");requestAnimationFrame(()=>box.classList.toggle("chMore",b.scrollHeight>b.clientHeight+2));
    b.onclick=()=>{if(box.classList.contains("chMore")||box.classList.contains("chOpen"))box.classList.toggle("chOpen")};b.onkeydown=e=>{if(e.key==="Enter")b.onclick()}}
  // バッジ
  const chips=[];const has=Object.keys(SHIFTS).length>0;
  if(has){const mc=monthCount(now);if(mc.total)chips.push(`🗓 今月 ${mc.cnt}回出勤`);
    const o=offInfo(now);
    if(o.unknown)chips.push("🗓 次のシフトを入れてね");
    else if(o.i===0)chips.push("🌸 今日はお休み");
    else if(o.n===0)chips.push("🌸 明日はお休み");
    else chips.push(`🌸 あと${o.n}日でお休み`)}
  if(payMsg)chips.unshift(payMsg.startsWith("🎁")?"🎁 今日はボーナス":"💰 今日は給料日");
  {let yay=!!payMsg||!!bdayKind(now);if(!yay&&has){const o=offInfo(now);yay=!o.unknown&&(o.i===0||o.n===0)}box.classList.toggle("yay",yay)}
  document.getElementById("cheerChips").innerHTML=chips.map(c=>`<span class="chip">${c}</span>`).join("");
  box.style.display="";
  renderPlanCheer(now);
}
// 「あした何時に出る？」の前向きなひとこと
function renderPlanCheer(now){
  const el=document.getElementById("pCheer");if(!el)return;now=now||jstNow();
  if(!Object.keys(SHIFTS).length){el.innerHTML="🧸 シフトCSVを読み込むと、お休みまであと何日か数えるよ";return}
  const o=offInfo(now);let t;
  if(o.unknown){t=o.n>0?`わかってる分だけで、あと${o.n}日以上お仕事だよ。新しいシフトが出たら読み込んでね🧸`:"この先のシフトがまだ入ってないみたい。新しいシフトが出たら読み込んでね🧸"}
  else if(o.i===0)t=cheerPick("l_off_today",CHEER_LINE.off_today);
  else if(o.i===1&&o.st==="after")t=cheerPick("l_off_tmr_done",CHEER_LINE.off_tmr_done);
  else if(o.i===1){const y=SHIFTS[ymd(dayAdd(now,-1))];const L=CHEER_LINE.off_tmr_pending.concat(y&&!y.off?CHEER_LINE.off_tmr_last:[]);t=cheerPick("l_off_tmr",L)}
  else if(o.n===1)t=cheerPick("l_one",CHEER_LINE.one_tmr);
  else t=cheerPick("l_n",CHEER_LINE.n).replace("{n}",o.n).replace("{off}",mdw(o.d));
  if(!o.unknown&&o.len>=2)t+=` <span class="cheerRen">${o.i===0?"お休みは":`${mdw(o.d)}から`}${o.len}連休だよ🌸</span>`;
  el.innerHTML=t;
}

// ===== 天気 & コーデ =====
function icon(w){const map=[["雪","⛄"],["雷","⚡"],["雨","☔"],["霧","🌫️"],["曇","☁️"],["晴","☀️"]];
  const parts=w.split(/のち|時々|一時/);const ic=parts.map(p=>{for(const [k,v] of map)if(p.includes(k))return v;return "🌈"});
  return ic.slice(0,2).join(w.includes("のち")?"→":"")}
// 服装アドバイス(朝=出発、昼=日中、夜=帰り)
function outfit(sl){
  const m=sl.m,d=sl.n,e=sl.e;
  const wind=m.wind||0;const feel=m.f!=null?m.f:m.t-(wind>=4?2:wind>=2?1:0);
  let main,chips=[],outer="";
  if(feel<=4){main="朝はすっごく寒いよ…！<b>ダウンコート</b>に<b>マフラー・手袋</b>までしっかりね";chips.push("ダウン","マフラー","手袋");outer="ダウン＋マフラー"}
  else if(feel<=8){main="朝はかなり冷えるよ。<b>厚手のコート</b>に<b>マフラー</b>があると安心";chips.push("厚手コート","マフラー");outer="厚手コート"}
  else if(feel<=12){main="ひんやり朝だよ。<b>コート</b>か<b>トレンチ</b>をはおってね";chips.push("コート");outer="コート"}
  else if(feel<=16){main="朝は少し肌寒いかな。<b>薄手のコート</b>や<b>ジャケット</b>がちょうどいいよ";chips.push("薄手コート","ジャケット");outer="薄手コート"}
  else if(feel<=20){main="過ごしやすい朝！<b>カーディガン</b>か<b>パーカー</b>くらいでOK";chips.push("カーディガン");outer="カーディガン"}
  else if(feel<=24){main="あったかい朝だよ。<b>長袖1枚</b>で大丈夫そう";chips.push("長袖");outer="長袖1枚"}
  else{main="朝からもう暑いくらい！<b>半袖</b>でいこう。水分補給もわすれずにね";chips.push("半袖");outer="半袖"}
  let extra="";
  if(m.f!=null){const df=m.f-m.t;extra=df<=-2?`<br>🌡 朝は気温${m.t}℃だけど、体感は<b>${m.f}℃</b>くらい。数字より寒く感じるよ`:df>=2?`<br>🌡 朝は気温${m.t}℃で、体感は<b>${m.f}℃</b>くらい。数字よりあったかく感じるよ`:`<br>🌡 朝の体感は<b>${m.f}℃</b>くらい。気温(${m.t}℃)とほぼ同じだよ`}
  // 中に着るもの(昼の気温で決める)
  if(d){
    const gap=d.t-m.t;
    if(gap>=8){
      const inner=d.t>=22?"半袖や薄手のカットソー":d.t>=17?"薄手の長袖":"薄手のニット";
      extra+=`<br>☀️ 昼は<b>${d.t}℃</b>まで上がるよ（朝との差${Math.round(gap)}℃）。中は<b>${inner}</b>にして、アウターは脱いで持てるものにしてね`;
      chips.push({t:"脱ぎ着しやすく",c:"warm"});
    }else if(feel<=12){
      extra+=`<br>🧶 昼も${d.t}℃くらいで上がりにくいから、中は<b>ニット</b>であったかくね`;chips.push("ニット");
    }
  }
  if(e&&e.t<=m.t-2){extra+=`<br>🌙 夜は<b>${e.t}℃</b>まで下がるから、帰りも寒いよ`}
  else if(e&&d&&d.t-e.t>=6){extra+=`<br>🌙 夜は${e.t}℃に下がるから、帰りに上着をまた着てね`}
  const pop=Math.max(m.p||0,d?d.p||0:0,e?e.p||0:0);
  const rainWhen=[m,d,e].map((x,i)=>x&&(x.p||0)>=50?["朝","昼","夜"][i]:null).filter(Boolean);
  if(pop>=50){extra+=`<br>☔ ${rainWhen.join("・")}は雨の確率が高いから<b>傘</b>は必ず持ってね`;chips.push({t:"傘必須",c:"rain"})}
  else if(pop>=30){extra+="<br>🌂 念のため<b>折りたたみ傘</b>があると安心";chips.push({t:"折りたたみ傘",c:"rain"})}
  if(Math.max(wind,d?d.wind||0:0)>=5){extra+="<br>💨 風が強めだから体感はもっと寒いよ";chips.push({t:"風つよめ",c:"wind"})}
  const chipHtml=chips.map(c=>typeof c==="string"?`<span class="chip">${c}</span>`:`<span class="chip ${c.c}">${c.t}</span>`).join("");
  /* 朝・昼・夜の着こなし（1日の流れ）。長い説明はここに短くまとめ、雨・風だけ下に1行 */
  const ofWrap=w=>String(w).replace(/＋/g,"＋<wbr>").replace(/(で)(OK)/g,"<wbr>$1$2").replace(/(<\/b>)(?!<wbr>)/g,"$1<wbr>"); /* 「ダウン＋マフラ／ー」「でO／K」と変なところで折り返さない（2026-12-10） */
  const cell=(k,l,t,w)=>`<div class="ofC ${k}"><div class="ofR"><span class="ofL">${l}</span><span class="ofT">${t}</span></div><span class="ofW">${ofWrap(w)}</span></div>`;
  const gap=d?d.t-m.t:0,inner=d?(d.t>=22?"半袖":d.t>=17?"薄手長袖":"薄手ニット"):"";
  const mid=!d?"":gap>=8?`<b>${inner}</b>でOK`:feel<=12?`中は<b>ニット</b>`:"朝のままでOK";
  const eve=!e?"":(e.t<=m.t-2)?"<b>しっかり防寒</b>":(d&&d.t-e.t>=6)?"<b>上着をまた着て</b>":"朝のままでOK";
  const tl=cell("tm","朝",m.f!=null?`体感 ${m.f}℃`:"",`<b>${outer}</b>`)+(d?cell("td","昼",gap>=8?"上着オフ":"",mid):"")+(e?cell("tn","夜",(d&&d.t-e.t>=6)?"帰り":"",eve):"");
  const note=extra.split("<br>").filter(x=>/^(☔|🌂|💨)/.test(x)).join("<br>");
  return `<div class="ofMain">${main}</div><div class="ofTl">${tl}</div>${note?`<div class="ofNote">${note}</div>`:""}`;
}
function laundry(sl){
  const x=sl.dry;if(!x)return "";const p=x.p||0;let lv,msg;
  if(x.wet||p>=60){lv="ng";msg="🏠 <b>部屋干し</b>がいいよ。昼間に雨が降りそう"}
  else if(p>=40){lv="so";msg="🤔 <b>ちょっと心配</b>。干すなら軒下か、早めに取りこんでね"}
  else{let sc=0;sc+=x.sun>=.6?2:x.sun>=.3?1:0;sc+=x.t>=20?2:x.t>=12?1:0;sc+=x.wind>=2?1:0;if(x.hum!=null)sc+=x.hum<=50?2:x.hum<=65?1:x.hum>=80?-1:0;
    if(sc>=5){lv="ok";msg="✨ <b>よく乾くよ！</b>外干しびより。厚手のものもいけそう"}
    else if(sc>=3){lv="ok";msg="👕 <b>外干しOK</b>。薄手のものならしっかり乾くよ"}
    else{lv="so";msg="🌥 <b>乾きにくいかも</b>。外に干せるけど、厚手のものは部屋干しと合わせてね"}}
  let ex="";if(lv!=="ng"&&sl.e&&(sl.e.p||0)>=50)ex+=" 夜は雨の心配があるから<b>夕方までに取りこんで</b>ね";
  if(lv!=="ng"&&x.wind>=7)ex+=" 風が強いから<b>洗濯ばさみでしっかり</b>とめてね";
  const body=`<div class="laundry l-${lv}"><span class="lt">🧺 洗濯</span><span>${msg}${ex}<span class="ld">昼間 ${x.t}℃${x.hum!=null?"・湿度"+x.hum+"%":""}・☂${x.p??"-"}%</span></span></div>`;
  // 洗濯日和(lv=ok)は外干しファーちゃん、雨の日(lv=ng)は雨の日のファーちゃん、乾きにくい日(lv=so)は曇りの日のファーちゃんの絵を添える
  const lImg=lv==="ok"?"weather/laundry.webp":lv==="ng"?"weather/laundry-rain.webp":lv==="so"?"weather/laundry-mid.webp":null;
  return lImg?`<div class="ldWrap"><img class="ldBear" src="${lImg}" alt="洗濯をするファーちゃん">${body}</div>`:body;
}
function sevNote(sl){const x=sl.sev;if(!x)return "";const a=[];
  if(x.rain>=20)a.push(`☔ 1時間に<b>${Math.round(x.rain)}mm</b>くらいの強い雨の予報`);else if(x.rain>=10)a.push(`☔ 1時間に${Math.round(x.rain)}mmくらいのやや強い雨の予報`);
  if(x.gust>=20)a.push(`💨 瞬間的に<b>${x.gust}m/s</b>の強い風の予報`);else if(x.gust>=15)a.push(`💨 瞬間的に${x.gust}m/sの風の予報`);
  if(x.thunder)a.push("⚡ 雷の予報");
  return a.length?`<div class="sev">⚠️ ${a.join("<br>")}<br><span>電車の遅れに気をつけて、早めに出るのが安心だよ</span></div>`:""}
// 気象庁の警報・注意報(東京地方・大田区)と台風情報
const JMA_AREA="1311100",JMA_REGION="130010";
// 種類コード→名前(気象庁の警報・注意報ページの表示に合わせた対応表)
const JMA_KIND={"02":"暴風雪警報","03":"大雨警報","05":"暴風警報","06":"大雪警報","07":"波浪警報","08":"高潮警報","09":"土砂災害警報","10":"大雨注意報","12":"大雪注意報","13":"風雪注意報","14":"雷注意報","15":"強風注意報","16":"波浪注意報","17":"融雪注意報","19":"高潮注意報","20":"濃霧注意報","21":"乾燥注意報","22":"なだれ注意報","23":"低温注意報","24":"霜注意報","25":"着氷注意報","26":"着雪注意報","29":"土砂災害注意報","32":"暴風雪特別警報","33":"大雨特別警報","35":"暴風特別警報","36":"大雪特別警報","37":"波浪特別警報","38":"高潮特別警報","39":"土砂災害特別警報","43":"大雨危険警報","48":"高潮危険警報","49":"土砂災害危険警報"};
function kindLv(n){return /特別警報/.test(n)?4:/危険警報/.test(n)?3:/警報/.test(n)?2:1}
async function loadJMA(){
  const el=document.getElementById("alertBox");if(!el)return;let html="";
  try{
    const j=await getJSON("https://www.jma.go.jp/bosai/warning/data/r8/130000.json");
    const latest={};(Array.isArray(j)?j:[j]).forEach(e=>{const k=e.dataTypeCode||"x";if(!latest[k]||e.reportDatetime>latest[k].reportDatetime)latest[k]=e});
    const pick=(key,code)=>{const set=new Map();Object.values(latest).forEach(e=>{const a=((e.warning||{})[key]||[]).find(x=>x.areaCode===code);
      (a&&a.kinds||[]).forEach(k=>{if(!k.status||/なし|解除/.test(k.status))return;const n=JMA_KIND[k.code]||"警報・注意報";set.set(n,kindLv(n))})});return [...set.entries()].sort((x,y)=>y[1]-x[1])};
    const ota=pick("class20Items",JMA_AREA),reg=pick("class10Items",JMA_REGION);
    const list=ota.length?ota:reg;
    if(list.length){const top=Math.max(...list.map(x=>x[1]));
      html+=`<div class="alert lv${top}">🚨 <b>${ota.length?"大田区":"東京地方"}</b>に出てるよ：<div class="kinds">${list.map(([n,l])=>`<span class="kd lv${l}">${n}</span>`).join("")}</div><a href="https://www.jma.go.jp/bosai/warning/#area_type=offices&area_code=130000" target="_blank" rel="noopener">気象庁でくわしく見る →</a></div>`}
  }catch(e){}
  try{
    const t=await getJSON("https://www.jma.go.jp/bosai/information/data/typhoon.json");const now=Date.now();
    const seen={};(Array.isArray(t)?t:[]).filter(x=>x.reportDatetime&&now-new Date(x.reportDatetime).getTime()<36*3600e3).forEach(x=>{const k=x.headTitle||"";if(!seen[k])seen[k]=x});
    const list=Object.values(seen);
    if(list.length)html+=`<div class="alert typh">🌀 <b>${list.map(x=>(x.headTitle||"台風情報").replace(/に関する情報$/,"")).join("、")}</b>の情報が出てるよ<br><a href="https://www.jma.go.jp/bosai/map.html#contents=typhoon" target="_blank" rel="noopener">気象庁の台風情報を見る →</a></div>`;
  }catch(e){}
  el.innerHTML=html;
}
let SEL=null; // タップで選んだ日
function defaultDay(){const now=jstNow();const t=new Date(now);if(now.getHours()>=21)t.setDate(t.getDate()+1);return ymd(t)} /* 2026-12-10 本人：6:30で「あした」になるのは意図してない→きょうの夜(〜21時)が終わるまではきょう */
function selectDay(d){SEL=d;renderWx()}
// ===== 天気クマの挿絵 =====
// 【絵の変更ルール(明記)】
// ・判定に使うのは「選んだ日の1日の天気ラベル」だけ。これは下の日付カードに出る天気と同一の値。
//   朝・昼・夜の時間帯ラベルは判定に使わない(日ラベルとズレて見えるため)。
// ・ラベル→絵の対応: 晴/晴時々曇→晴れの絵、曇→曇りの絵、霧→曇りの絵(代用)、
//   小雨/雨/にわか雨→雨の絵、雪→雪の絵、雷雨→雷雨の絵。
// ・数値による上書きは次の3つだけ(優先順位: 台風>雷雨>大雨>雪>強風>通常ラベル):
//   台風=雨系ラベル かつ その日の最大風速8m/s以上、大雨=雨系ラベル かつ その日の最大雨量10mm/h以上、
//   強風=その日の最大風速8m/s以上(雨系・雪・雷雨の日はそちらの絵を優先)。
const BEAR_HEAVY_RAIN=10; // 大雨とみなす雨量(mm/h)
const BEAR_STRONG_WIND=8; // 強風・台風とみなす風速(m/s)
function bearPick(w,wind,rain){
  if(!w)return null;
  const rainy=["小雨","雨","にわか雨"].includes(w);
  wind=wind||0;rain=rain||0;
  if(rainy&&wind>=BEAR_STRONG_WIND)return {img:"typhoon",cap:"台風みたいな天気（雨＋強風）"};
  if(w==="雷雨")return {img:"thunder",cap:"雷雨"};
  if(rainy&&rain>=BEAR_HEAVY_RAIN)return {img:"heavyrain",cap:"大雨"};
  if(w==="雪")return {img:"snow",cap:"雪"};
  if(wind>=BEAR_STRONG_WIND)return {img:"wind",cap:"強風"};
  if(w==="晴"||w==="晴時々曇")return {img:"sunny",cap:"晴れ"};
  if(w==="曇")return {img:"cloudy",cap:"曇り"};
  if(w==="霧")return {img:"cloudy",cap:"霧（曇りの絵）"};
  if(rainy)return {img:"rain",cap:"雨"};
  return {img:"cloudy",cap:w};
}
function rainRanges(rh){if(!rh||!rh.length)return "";const r=[];let a=rh[0],b=rh[0];
  for(let k=1;k<=rh.length;k++){const h=rh[k];if(h===b+1){b=h;continue}r.push(a===b?`${a}時`:`${a}〜${b+1}時`);a=b=h}return r.join("・")}
function updateWxBear(sl,dayW,dd){
  const wrap=document.getElementById("wxBearBox"),img=document.getElementById("wxBear"),cap=document.getElementById("wxBearCap");
  if(!wrap)return;
  let wind=0,rain=0;
  if(sl){wind=Math.max(sl.m?sl.m.wind||0:0,sl.n?sl.n.wind||0:0,sl.e?sl.e.wind||0:0);rain=sl.sev?sl.sev.rain||0:0}
  if(sl&&sl.dw!=null){dayW=sl.dw;rain=sl.rmax||0;const rainy=["小雨","雨","にわか雨"].includes(dayW);wind=rainy?(sl.storm?99:0):(sl.wmax||wind)}
  const pick=bearPick(dayW,wind,rain);
  const w2=document.getElementById("wxBearBox2"),i2=document.getElementById("wxBear2"),c2=document.getElementById("wxBearCap2");
  wxSkySet(pick&&pick.img);
  if(!pick){wrap.style.display="none";if(w2)w2.style.display="none";return}
  img.src=`weather/${pick.img}.webp?v=20261119`;
  cap.textContent=dd?`🧸 ${dd.getMonth()+1}/${dd.getDate()}の天気：${pick.cap}`:`🧸 天気：${pick.cap}`;
  wrap.style.display="";
  if(w2){i2.src=img.src;i2.alt=img.alt;c2.textContent=cap.textContent;w2.style.display=""}
}
function slotBox(lbl,time,x,cls){
  if(!x)return `<div class="mbox ${cls||""}"><span class="h">${lbl}<small>${time}</small></span><span class="p">データなし</span></div>`;
  return `<div class="mbox ${cls||""}"><span class="h">${lbl}<small>${time}</small></span><span class="ic">${icon(x.w)}</span><span class="tmp">${x.t}<small>℃</small></span><span class="p">☂${x.p??"-"}%<br>風${x.wind}m</span></div>`;
}
// 空の窓：いまの時間帯（朝焼け・昼・夕方・夜）と、その日の天気（クマの絵と同じ判定）で空の色と降りものを変える
/* 空の時間帯は、その日の東京の日の出・日の入り（Open-Meteo）で決める。
   朝焼け＝日の出36分前〜日の出30分後、夕方＝日の入り30分前〜日の入り36分後（36分は国立天文台の暦の「夜明け・日暮れ」）。
   データがないときは前の決め方（4・9・16・19時）にする */
const SKY_PRE=36,SKY_POST=30;let SKY_IMG=null;
function skyTod(now){const m=now.getHours()*60+now.getMinutes();const s=WX&&WX.sun&&WX.sun[ymd(now)];
  if(!s){const h=now.getHours();return h>=4&&h<9?"dawn":h>=9&&h<16?"day":h>=16&&h<19?"eve":"night"}
  const [r,st]=s;return m>=r-SKY_PRE&&m<r+SKY_POST?"dawn":m>=r+SKY_POST&&m<st-SKY_POST?"day":m>=st-SKY_POST&&m<st+SKY_PRE?"eve":"night"}
function wxSkySet(img){const el=document.getElementById("wxSky");if(!el)return;if(img!==undefined)SKY_IMG=img;
  const tod=skyTod(jstNow());
  const w=SKY_IMG||"cloudy",g=w==="sunny"?"clear":w==="snow"?"snow":(w==="cloudy"||w==="wind")?"over":"storm";
  el.className="wxSky "+tod+" w-"+w+" g-"+g;
  el.querySelectorAll(".sx-c1,.sx-c2").forEach(c=>{c.classList.toggle("s",g==="clear");c.classList.toggle("d",g!=="clear")})}
setInterval(()=>{try{wxSkySet()}catch(e){}},60000); /* 開きっぱなしでも時間が来たら空を切り替える */
function renderWx(){
  const now=jstNow();const today=ymd(now);
  const p7=new Date(now);p7.setDate(p7.getDate()-7);const from=ymd(p7);
  const days=(WX.days||[]).filter(x=>x.d>=from).slice(0,15);
  const first=!SEL;
  if(!SEL||!days.find(x=>x.d===SEL))SEL=days.find(x=>x.d===defaultDay())?defaultDay():(days[0]&&days[0].d);
  const key=SEL;const sl=(WX.slots||[]).find(x=>x.date===key);
  const dd=key?new Date(key+"T00:00:00"):null;
  const ahead=dd?Math.round((dd-new Date(today+"T00:00:00"))/86400000):0;
  const lab=ahead===0?"☀️ きょう":ahead===1?"🌙 あした":ahead===-1?"🕰 きのう":ahead<0?`🕰 ${-ahead}日前`:"📅";
  document.getElementById("mTitle").textContent=dd?`${lab} ${dd.getMonth()+1}/${dd.getDate()}(${WEEK[dd.getDay()]})の朝・昼・夜`:"天気";
  const mEl=document.getElementById("morning"),bEl=document.getElementById("bubble");
  if(sl&&sl.m){
    mEl.innerHTML=slotBox("朝","5〜7時",sl.m,"tm")+slotBox("昼","12〜15時",sl.n,"td")+slotBox("夜","18〜21時",sl.e,"tn");
    const rt=rainRanges(sl.rh);const rainLine=rt?`<div class="note" style="margin:0 0 6px">☔ この日の雨の予報は <b>${rt}ごろ</b> だよ${(sl.rh||[]).every(h=>h<5||h>21)?"（出かける時間帯の朝・昼・夜にはかからない予報）":""}</div>`:"";
    bEl.innerHTML=rainLine+(ahead<0?`<div class="note">🕰 ${-ahead}日前の天気だよ(当時の予報データの記録なので、実際の観測とは少しちがうことがあるよ)</div>`+outfit(sl)+laundry(sl):sevNote(sl)+outfit(sl)+laundry(sl)+(ahead>=3?'<div class="note">3日以上先の予報だから、目安くらいに見てね</div>':""));
  }else{mEl.innerHTML="";bEl.innerHTML="いま天気を取ってきてるよ…ちょっと待ってね🧸"}
  const dayE=days.find(x=>x.d===key);updateWxBear(sl,dayE?dayE.w:"",dd);
  {const cl=document.getElementById("cheerLbl");if(cl){if(key!==today){cl.textContent=`🧸 ここは今日(${now.getMonth()+1}/${now.getDate()})のひとことだよ`;cl.style.display=""}else cl.style.display="none"}}
  document.getElementById("wx").innerHTML=days.map(x=>{const d2=new Date(x.d+"T00:00:00");const w=d2.getDay();
    const cls=w===6?"sat":(w===0||HOLI.has(x.d))?"sun":"";const l=x.d===today?"きょう":`${d2.getMonth()+1}/${d2.getDate()}`;
    return `<div class="wd ${x.d===SEL?"sel":""} ${x.d===today?"today":""} ${x.d<today?"past":""}" onclick="selectDay('${x.d}')"><div class="d ${cls}">${l}(${WEEK[w]})</div><div class="ic">${icon(x.w)}</div><div class="tx">${x.w}</div><div><span class="hi">${x.hi}°</span> <span class="lo">${x.lo}°</span></div><div class="pop">☂ ${x.p??"-"}%</div>${(()=>{const q=(WX.slots||[]).find(y=>y.date===x.d);const t=q&&rainRanges(q.rh);return t?`<div class="rh">☔${t.length>9?t.split("・")[0]+"…":t}</div>`:""})()}</div>`}).join("");
  if(first){const wxEl=document.getElementById("wx"),te=wxEl.querySelector(".today");if(te)wxEl.scrollLeft=te.offsetLeft-wxEl.offsetLeft-6}
  document.getElementById("wxNote").innerHTML=WX.issued?`日付をタップすると切り替わるよ(左にスクロールすると過去1週間) ・ ${WX.source} ・ ${WX.issued} ・ <a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a>`:"天気を読み込み中…☁️";
}

// ===== Open-Meteo から最新の天気を取得(開くたびに)=====
const LAT=35.561, LON=139.716; // 大田区
function wmo(c){
  if(c==null)return "";
  if(c<=1)return "晴"; if(c===2)return "晴時々曇"; if(c===3)return "曇";
  if(c===45||c===48)return "霧";
  if(c>=51&&c<=57)return "小雨"; if(c>=61&&c<=67)return "雨";
  if(c>=71&&c<=77)return "雪"; if(c>=80&&c<=82)return "にわか雨"; if(c===85||c===86)return "雪";
  if(c>=95)return "雷雨"; return "曇";
}
const r1=x=>x==null?null:Math.round(x*10)/10;
async function getJSON(u){const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw new Error(r.status);return r.json()}
async function loadWx(){
  const base=`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&timezone=Asia%2FTokyo&wind_speed_unit=ms&forecast_days=8&past_days=7`;
  try{
    const hv="temperature_2m,precipitation_probability,weather_code,wind_speed_10m,relative_humidity_2m,apparent_temperature,precipitation,wind_gusts_10m";
    const dv="weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset";
    const [a,j]=await Promise.all([
      getJSON(`${base}&hourly=${hv}&daily=${dv}`),
      getJSON(`${base}&hourly=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&models=jma_seamless`).catch(()=>null)
    ]);
    const H=a.hourly, JH=j&&j.hourly, D=a.daily, JD=j&&j.daily;
    const pick=(jv,av)=>(jv!=null&&!Number.isNaN(jv))?jv:av;
    const idx={};H.time.forEach((t,i)=>idx[t]=i);
    const slots=[];
    const val=(arr,jarr,i)=>pick(jarr&&jarr[i],arr[i]);
    D.time.forEach(d=>{
      const seg=(h0,h1,mode)=>{const ii=[];for(let h=h0;h<=h1;h++){const i=idx[`${d}T${pad(h)}:00`];if(i!=null)ii.push(i)}
        const ts=ii.map(i=>val(H.temperature_2m,JH&&JH.temperature_2m,i)).filter(v=>v!=null);if(!ts.length)return null;
        const codes=ii.map(i=>val(H.weather_code,JH&&JH.weather_code,i)).filter(v=>v!=null);
        const ps=H.precipitation_probability?ii.map(i=>H.precipitation_probability[i]).filter(v=>v!=null):[];
        const ws=ii.map(i=>val(H.wind_speed_10m,JH&&JH.wind_speed_10m,i)).filter(v=>v!=null);
        let bi=null,bt=null;ii.forEach(i=>{const v=val(H.temperature_2m,JH&&JH.temperature_2m,i);if(v==null)return;if(bt==null||(mode==="max"?v>bt:v<bt)){bt=v;bi=i}});
        // 体感温度は気象庁モデルの気温に合わせて補正(気温と体感で別のモデルの値が混ざらないように)
        const fv=(H.apparent_temperature&&bi!=null&&H.apparent_temperature[bi]!=null)?H.apparent_temperature[bi]+(bt-(H.temperature_2m[bi]??bt)):null;
        return {f:fv!=null?r1(fv):null,t:r1(mode==="max"?Math.max(...ts):Math.min(...ts)),w:wmo(codes.length?Math.max(...codes):null),
          p:ps.length?Math.max(...ps):null,wind:Math.round(ws.length?Math.max(...ws):0)}};
      const dry=(()=>{const ii=[];for(let h=9;h<=16;h++){const i=idx[`${d}T${pad(h)}:00`];if(i!=null)ii.push(i)}if(!ii.length)return null;
        const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;const g=(arr,jarr)=>ii.map(i=>val(arr,jarr,i)).filter(v=>v!=null);
        const codes=g(H.weather_code,JH&&JH.weather_code);const ps=H.precipitation_probability?ii.map(i=>H.precipitation_probability[i]).filter(v=>v!=null):[];
        const hs=H.relative_humidity_2m?ii.map(i=>H.relative_humidity_2m[i]).filter(v=>v!=null):[];
        return {t:r1(avg(g(H.temperature_2m,JH&&JH.temperature_2m))),p:ps.length?Math.max(...ps):null,wind:Math.round(Math.max(0,...g(H.wind_speed_10m,JH&&JH.wind_speed_10m))),
          hum:hs.length?Math.round(avg(hs)):null,wet:codes.some(c=>c>=51),sun:codes.filter(c=>c<=1).length/Math.max(1,codes.length)}})();
      const sev=(()=>{const ii=[];for(let h=0;h<=23;h++){const i=idx[`${d}T${pad(h)}:00`];if(i!=null)ii.push(i)}
        const g=k=>H[k]?ii.map(i=>H[k][i]).filter(v=>v!=null):[];const pr=g("precipitation"),gu=g("wind_gusts_10m");
        return {rain:pr.length?Math.max(...pr):0,gust:gu.length?Math.round(Math.max(...gu)):0,thunder:ii.some(i=>(val(H.weather_code,JH&&JH.weather_code,i)||0)>=95)}})();
      const hr=(()=>{const rh=[];let dc=null,storm=false,rmax=0,wmax=0;for(let h=0;h<=23;h++){const i=idx[`${d}T${pad(h)}:00`];if(i==null)continue;
          const c=val(H.weather_code,JH&&JH.weather_code,i),p=H.precipitation_probability?H.precipitation_probability[i]:null,pr=H.precipitation?H.precipitation[i]:0,w=val(H.wind_speed_10m,JH&&JH.wind_speed_10m,i)||0;
          const wet=(c!=null&&c>=51&&!(c>=71&&c<=77)&&c!==85&&c!==86)||(p!=null&&p>=50)||(pr||0)>=0.5;if(wet)rh.push(h);
          if(h>=5&&h<=21){if(c!=null&&(dc==null||c>dc))dc=c;if(wet&&w>=8)storm=true;if(wet)rmax=Math.max(rmax,pr||0);wmax=Math.max(wmax,w)}}
        return {rh,dw:dc==null?null:wmo(dc),storm,rmax,wmax}})();
      const m=seg(5,7,"min");if(m)slots.push({date:d,m,n:seg(12,15,"max"),e:seg(18,21,"min"),dry,sev,...hr});
    });
    const days=D.time.map((d,i)=>({d,w:wmo(pick(JD&&JD.weather_code[i],D.weather_code[i])),
      hi:Math.round(pick(JD&&JD.temperature_2m_max[i],D.temperature_2m_max[i])),lo:Math.round(pick(JD&&JD.temperature_2m_min[i],D.temperature_2m_min[i])),
      p:D.precipitation_probability_max?D.precipitation_probability_max[i]:null}));
    /* 日の出・日の入り（日付ごと、0時からの分） */
    const hm=t=>{const x=String(t||"").slice(11,16).split(":");return x.length===2?(+x[0])*60+(+x[1]):null};
    const sun={};if(D.sunrise&&D.sunset)D.time.forEach((d,i)=>{const r=hm(D.sunrise[i]),st=hm(D.sunset[i]);if(r!=null&&st!=null)sun[d]=[r,st]});
    const n=jstNow();
    WX={sun,issued:`${n.getMonth()+1}/${n.getDate()} ${n.getHours()}:${pad(n.getMinutes())} 取得`,source:"Open-Meteo(気象庁モデルほか)",slots,days};
    try{localStorage.setItem("yumebell_wx4",JSON.stringify(WX))}catch(e){}
    renderWx();
  }catch(e){
    const el=document.getElementById("wxNote");
    const bEl=document.getElementById("bubble"),wait=bEl&&/取ってきてるよ/.test(bEl.textContent);
    if(wait)bEl.innerHTML="天気を取ってこられなかったよ。電波のいいところで、画面を下に引っぱって更新してね🧸"; // お知らせは1回だけ（2026-11-22）
    if(el)el.innerHTML=wait?"":`⚠️ 天気を取ってこられなかったよ(電波を確認してね)${WX.days.length?" ・ 前回のデータを表示中":""}`; // 「取ってきてるよ」と同時に出ないように（2026-11-22）
  }
}

// ===== イベント =====
function setTab(t){S.tab=t;save();
  document.getElementById("tabGo").classList.toggle("on",t==="go");document.getElementById("tabBack").classList.toggle("on",t==="back");
  document.getElementById("heroImg").src=t==="go"?"hero-go.webp?v=20261127":"hero-back.webp?v=20261127";
  document.getElementById("pTime").value=t==="go"?"07:00":"18:00";renderPlanUI();renderNow();applyShiftForDate(t==="go")}
document.getElementById("tabGo").onclick=()=>setTab("go");
document.getElementById("tabBack").onclick=()=>setTab("back");
document.getElementById("pBtn").onclick=plan;
document.getElementById("pFormBtn").onclick=()=>pFormOpen(document.getElementById("pForm").hidden);
const sw=document.getElementById("sWalk"),sb=document.getElementById("sBuf"),st3=document.getElementById("sT3");
sw.value=S.walk;sb.value=S.buf;st3.value=S.t3;
const sar=document.getElementById("sArr");sar.value=S.arrive;
sar.oninput=()=>{S.arrive=Math.max(0,Math.min(120,+sar.value||0));save();if(pAuto)setAutoDate();applyShiftForDate(true)};
const spm=document.getElementById("sPaidMonths");
if(spm){if(!S.paidMonths)S.paidMonths={};
  const now0=jstNow(),fy0=now0.getMonth()>=3?now0.getFullYear():now0.getFullYear()-1;
  let gh=`<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px">`;
  for(let i=0;i<12;i++){const y=fy0+Math.floor((3+i)/12),m=(3+i)%12+1,k=`${y}-${pad(m)}`;
    gh+=`<label style="font-size:11px;color:var(--sub);display:flex;flex-direction:column;gap:2px">${m}月<input type="number" min="0" max="31" data-pm="${k}" value="${S.paidMonths[k]??""}" placeholder="0" style="width:100%;box-sizing:border-box"></label>`}
  gh+=`</div><div class="note" style="margin-top:4px">シフトCSVを読み込んだ月は自動で数えるので、入力が要るのは未読込の月だけ</div>`;
  spm.innerHTML=gh;
  spm.querySelectorAll("input[data-pm]").forEach(inp=>{inp.oninput=()=>{S.paidMonths[inp.dataset.pm]=inp.value===""?0:Math.max(0,Math.min(31,+inp.value||0));save();renderPaid()}});
}
const sor=document.getElementById("sOtRate");
{const bm=document.getElementById("sBdayM"),bd=document.getElementById("sBdayD");if(bm&&bd){
  bm.innerHTML='<option value="">--</option>'+Array.from({length:12},(_,k)=>`<option value="${k+1}">${k+1}</option>`).join("");
  bd.innerHTML='<option value="">--</option>'+Array.from({length:31},(_,k)=>`<option value="${k+1}">${k+1}</option>`).join("");
  if(S.bday){const[m,d]=S.bday.split("-").map(Number);bm.value=m;bd.value=d}
  const upd=()=>{if(bm.value&&bd.value)S.bday=`${String(bm.value).padStart(2,"0")}-${String(bd.value).padStart(2,"0")}`;else delete S.bday;save();if(typeof renderBday==="function"){bdayCache=null;renderBday()}};
  bm.onchange=upd;bd.onchange=upd}}
if(sor){sor.value=S.otRate||"";sor.oninput=()=>{S.otRate=Math.max(0,+sor.value||0);save();renderOt()}}
const som=document.getElementById("sOtMonths");
if(som){if(!S.otMonths)S.otMonths={};
  const now1=jstNow(),fy1=now1.getMonth()>=3?now1.getFullYear():now1.getFullYear()-1;
  let oh=`<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px">`;
  for(let i=0;i<12;i++){const y=fy1+Math.floor((3+i)/12),m=(3+i)%12+1,k=`${y}-${pad(m)}`,e=S.otMonths[k]||{};
    oh+=`<label style="font-size:11px;color:var(--sub);display:flex;flex-direction:column;gap:2px">${m}月勤務<small style="font-size:9.5px">${m%12+1}/25支給</small><input type="number" min="0" max="200" data-oth="${k}" value="${e.h??""}" placeholder="時間" style="width:100%;box-sizing:border-box"><input type="number" min="0" max="999999" data-oty="${k}" value="${e.y??""}" placeholder="金額" style="width:100%;box-sizing:border-box"></label>`}
  oh+=`</div><div class="note" style="margin-top:4px">給与明細の「残業時間・残業代」をそのまま入れる欄。<b>働いた月</b>の欄に入れてね（例：11/25の明細＝10月勤務の欄）。入れた月は「明細」になって、勤怠ノートの計算と照らし合わせるよ</div>`;
  som.innerHTML=oh;
  const updOt=k=>{const hi=som.querySelector(`input[data-oth="${k}"]`),yi=som.querySelector(`input[data-oty="${k}"]`);
    const hv=Math.max(0,+hi.value||0),yv=Math.max(0,+yi.value||0);
    if(hv>0||yv>0)S.otMonths[k]={h:hv,y:yv,t:"pay"};else delete S.otMonths[k];
    save();renderOt()};
  som.querySelectorAll("input[data-oth],input[data-oty]").forEach(inp=>{inp.oninput=()=>updOt(inp.dataset.oth||inp.dataset.oty)});
}
window.syncSettingsUI=()=>{sw.value=S.walk;sb.value=S.buf;st3.value=S.t3;sar.value=S.arrive;{const r=document.getElementById("sOtRate");if(r&&document.activeElement!==r)r.value=S.otRate||""}
  document.querySelectorAll("input[data-pm]").forEach(i=>{const v=(S.paidMonths||{})[i.dataset.pm];i.value=v??""});
  document.querySelectorAll("input[data-oth]").forEach(i=>{const e=(S.otMonths||{})[i.dataset.oth];i.value=e&&e.h!=null?e.h:""});
  document.querySelectorAll("input[data-oty]").forEach(i=>{const e=(S.otMonths||{})[i.dataset.oty];i.value=e&&e.y!=null?e.y:""});
  try{renderNow()}catch(e){}};
sw.oninput=()=>{S.walk=Math.max(0,+sw.value||0);save();renderNow()};
sb.oninput=()=>{S.buf=Math.max(0,+sb.value||0);save();renderNow()};
st3.oninput=()=>{S.t3=Math.max(0,+st3.value||0);save();renderNow()};
document.querySelectorAll("#sDia button").forEach(b=>{b.classList.toggle("on",b.dataset.v===S.dia);b.onclick=()=>{S.dia=b.dataset.v;save();document.querySelectorAll("#sDia button").forEach(x=>x.classList.toggle("on",x===b));renderNow()}});
const mq=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;
function applyTheme(){const dark=S.theme==="dark"||(S.theme==="auto"&&mq&&mq.matches);document.body.classList.toggle("dark",!!dark);
  const bn=document.getElementById("bannerImg");if(bn){if(dark){if(!bn.dataset.light)bn.dataset.light=bn.src;bn.src="banner-night.webp"}else if(bn.dataset.light){bn.src=bn.dataset.light}}
  {const bb=document.getElementById("bannerBig");if(bb&&bn&&bb.src!==bn.src)bb.src=bn.src}
  const tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content=dark?"#2a1f3d":"#ffe3f1"}
if(mq&&mq.addEventListener)mq.addEventListener("change",applyTheme);
document.querySelectorAll("#sTheme button").forEach(b=>{b.classList.toggle("on",b.dataset.v===S.theme);b.onclick=()=>{S.theme=b.dataset.v;save();document.querySelectorAll("#sTheme button").forEach(x=>x.classList.toggle("on",x===b));applyTheme()}});
applyTheme();


// ===== 星占い(実際の天体の位置から計算) =====
// ===== 天体の位置(Paul Schlyter「How to compute planetary positions」の計算法。誤差は数分角程度) =====
const ASTRO=(()=>{
  const rad=Math.PI/180,rev=x=>x-Math.floor(x/360)*360,sin=x=>Math.sin(x*rad),cos=x=>Math.cos(x*rad),atan2=(y,x)=>Math.atan2(y,x)/rad;
  const dayNum=t=>t/86400000+2440587.5-2451543.5; // 2000年1月0日0時UTからの日数
  function kepler(M,e){let E=M+e/rad*sin(M)*(1+e*cos(M));for(let i=0;i<6;i++)E=E-(E-e/rad*sin(E)-M)/(1-e*cos(E));return E}
  function orbit(N,i,w,a,e,M){const E=kepler(M,e);const xv=a*(cos(E)-e),yv=a*Math.sqrt(1-e*e)*sin(E);const v=atan2(yv,xv),r=Math.hypot(xv,yv);
    return {x:r*(cos(N)*cos(v+w)-sin(N)*sin(v+w)*cos(i)),y:r*(sin(N)*cos(v+w)+cos(N)*sin(v+w)*cos(i)),z:r*sin(v+w)*sin(i),r,M,w,N}}
  const EL={
    mercury:d=>[48.3313+3.24587e-5*d,7.0047+5e-8*d,29.1241+1.01444e-5*d,0.387098,0.205635+5.59e-10*d,168.6562+4.0923344368*d],
    venus:d=>[76.6799+2.4659e-5*d,3.3946+2.75e-8*d,54.891+1.38374e-5*d,0.72333,0.006773-1.302e-9*d,48.0052+1.6021302244*d],
    mars:d=>[49.5574+2.11081e-5*d,1.8497-1.78e-8*d,286.5016+2.92961e-5*d,1.523688,0.093405+2.516e-9*d,18.6021+0.5240207766*d],
    jupiter:d=>[100.4542+2.76854e-5*d,1.303-1.557e-7*d,273.8777+1.64505e-5*d,5.20256,0.048498+4.469e-9*d,19.895+0.0830853001*d],
    saturn:d=>[113.6634+2.3898e-5*d,2.4886-1.081e-7*d,339.3939+2.97661e-5*d,9.55475,0.055546-9.499e-9*d,316.967+0.0334442282*d]};
  function sun(d){const w=282.9404+4.70935e-5*d,e=0.016709-1.151e-9*d,M=rev(356.047+0.9856002585*d);const E=kepler(M,e);
    const xv=cos(E)-e,yv=Math.sqrt(1-e*e)*sin(E);const v=atan2(yv,xv),r=Math.hypot(xv,yv);const lon=rev(v+w);return {lon,r,x:r*cos(lon),y:r*sin(lon),M,w}}
  function moon(d){const S=sun(d);const N=rev(125.1228-0.0529538083*d),i=5.1454,w=rev(318.0634+0.1643573223*d),a=60.2666,e=0.0549,M=rev(115.3654+13.0649929509*d);
    const o=orbit(N,i,w,a,e,M);let lon=atan2(o.y,o.x);
    const Ms=S.M,Ls=rev(S.M+S.w),Lm=rev(M+w+N),D=Lm-Ls,F=Lm-N;
    lon+=-1.274*sin(M-2*D)+0.658*sin(2*D)-0.186*sin(Ms)-0.059*sin(2*M-2*D)-0.057*sin(M-2*D+Ms)+0.053*sin(M+2*D)+0.046*sin(2*D-Ms)+0.041*sin(M-Ms)-0.035*sin(D)-0.031*sin(M+Ms)-0.015*sin(2*F-2*D)+0.011*sin(M-4*D);
    return rev(lon)}
  function planet(name,d){const S=sun(d);const p=EL[name](d);const o=orbit(p[0],p[1],p[2],p[3],p[4],rev(p[5]));let x=o.x+S.x,y=o.y+S.y;return rev(atan2(y,x))}
  function lonAll(t){const d=dayNum(t);const o={sun:sun(d).lon,moon:moon(d)};for(const k of Object.keys(EL))o[k]=planet(k,d);return o}
  function retro(name,t){const a=planet(name,dayNum(t)-0.5),b=planet(name,dayNum(t)+0.5);let df=b-a;if(df>180)df-=360;if(df<-180)df+=360;return df<0}
  return {lonAll,retro};
})();

const SIGNS=["牡羊座","牡牛座","双子座","蟹座","獅子座","乙女座","天秤座","蠍座","射手座","山羊座","水瓶座","魚座"];
// 各星座に伝統的に結びつけられている色
const SIGN_COL=[["レッド","#e8505b"],["ローズピンク","#f4a7b9"],["レモンイエロー","#ffe066"],["パールホワイト","#f4f1ea"],["ゴールド","#e6c15a"],["ネイビー","#2f3f6e"],["パステルブルー","#a9d4ff"],["ワインレッド","#8e2f45"],["パープル","#9b7cf0"],["ダークブラウン","#6b4a33"],["ターコイズ","#3ec6c0"],["ラベンダー","#c9b0ff"]];
// 月が通る場所(ハウス)ごとのテーマ
const HOUSE=[
 {t:"自分が主役になれる日",m:"月があなたの星座にめぐってきて、気持ちも行動力も上向き。自分のやりたいことを素直に選んでみて",i:"お気に入りのリップ"},
 {t:"お金と自分の価値の日",m:"お金や持ち物に目が向く日。家計や持ち物をていねいに見直すと、気持ちがすっきりしそう",i:"お財布"},
 {t:"コミュニケーションの日",m:"人との会話や連絡ごとがスムーズに進みやすい日。気になっていたメッセージは今日のうちに",i:"ボールペン"},
 {t:"おうち時間の日",m:"家や身近な人とのつながりに心が向く日。早めに帰って、ゆっくり休むのも◎",i:"マグカップ"},
 {t:"楽しむ日",m:"遊び心が運を呼ぶ日。カラオケで歌ったり甘いおやつを食べたりすると、一日が明るくなりそう",i:"アクセサリー"},
 {t:"整える日",m:"仕事や体調管理がはかどる日。いつもの段取りを見直すと、ぐっとラクになりそう",i:"ハンドクリーム"},
 {t:"人とのご縁の日",m:"まわりの人との関わりがカギになる日。相手の話をよく聞くと、いい流れが生まれそう",i:"ハンカチ"},
 {t:"深める日",m:"ひとつのことに集中しやすい日。ものごとを深く掘り下げると、思わぬ発見がありそう",i:"香りのあるもの"},
 {t:"視野を広げる日",m:"新しい知識や遠くの場所にご縁がある日。いつもと違う道や本が刺激になりそう",i:"本"},
 {t:"評価される日",m:"仕事や目標に向けて力を発揮しやすい日。きちんと積み重ねてきたことが認められそう",i:"腕時計"},
 {t:"仲間の日",m:"友だちや仲間とのつながりが運を運ぶ日。気軽に声をかけてみると楽しい展開に",i:"スマホケース"},
 {t:"ひと休みの日",m:"エネルギーをためる日。無理に動くより、一人の時間を大事にすると明日につながるよ",i:"ブランケット"}];
// 運勢の文章:[月のハウス12]×[月がいる星座の前半・中盤・後半(デーカン)3]×[月の満ち欠け 満ちていく/満月前後/欠けていく 3]=108通り
// FMSG の通し番号(ハウス×9＋デーカン×3＋満ち欠け)で、勢いのある文／休む・注意の文
const FMSG_UP=new Set([0,3,4,9,12,16,22,37,39,40,54,60,63,66,76,79,81,82,84,87]),FMSG_DOWN=new Set([5,14,29,31,34,50,58,68,85,86,95,100,104]);
const FMSG=[
// 1 自分が主役
[["新しいことを始めるのにぴったり。思いついたことは小さくでも動き出してみて","自分の気持ちがはっきりわかる日。迷っていたことに答えが出そう","いつもの自分を少しだけアップデート。髪型や服で気分を変えると◎"],
 ["あなたの存在感が自然と高まる日。笑顔でいるだけで人が集まってきそう","やる気が満ちあふれる日。勢いに乗って、気になっていたことを片づけよう","がんばりすぎた心をリセット。お風呂にゆっくりつかる時間もちゃんと作ってね"],
 ["直感がさえる日。ぱっと浮かんだアイデアはメモしておくと後で役立つよ","自分らしさが一番の武器になる日。まわりに合わせすぎなくて大丈夫","ひとつ手放すと、ひとつ軽くなる日。使っていない物を整理してみて"]],
// 2 お金・価値
[["持っている物のよさに気づける日。大切に使うと運がめぐるよ","収入や貯金のことを考えるのにいい日。家計簿をつけると発見があるかも","お財布の中を整えると運気アップ。レシートはこまめに処分してね"],
 ["自分の得意なことが評価されそうな日。遠慮せずに力を出していこう","お気に入りのおやつでひと休み。ほっとした気持ちが明日の力に","衝動買いには注意の日。カートに入れたら一晩寝かせてから決めよう"],
 ["五感が冴える日。おいしい物や心地いい香りで、気持ちがふわっと上向くよ","自分の価値を信じていい日。ほめられたら素直に受け取ってね","サブスクや固定費を見直すのにぴったり。小さな節約が大きな安心に"]],
// 3 コミュニケーション
[["連絡がスムーズにつながる日。気になっていた人へメッセージを送ってみて","雑談の中にヒントが隠れている日。ちょっとした会話を大切に","言葉を選ぶとうまくいく日。送信前に一度読み返すと安心だよ"],
 ["近場へのおでかけに運がある日。いつもと違う道を歩くと楽しい発見が","伝えたいことがしっかり届く日。大事な説明や相談は今日がチャンス","おしゃべりで気持ちが軽くなる日。モヤモヤは信頼できる人に話してみて"],
 ["学びや調べ物がはかどる日。気になるテーマを少しだけ深掘りしよう","人とのやりとりで笑顔が増える日。後輩や同僚に声をかけてみて","メールやメッセージの整理に向いている日。返信漏れがないかチェックを"]],
// 4 おうち時間
[["お部屋の模様替えや掃除がはかどる日。すっきりした空間が運を呼ぶよ","家族や身近な人との時間があたたかい日。ありがとうを言葉にしてみて","早めに帰ってのんびりするのが吉。湯船につかって疲れを流そう"],
 ["心のよりどころを感じられる日。好きな音楽や香りでくつろいで","気持ちが揺れやすい日。無理に予定を詰めず、余白を作っておこう","昔の思い出にふれると元気が出る日。アルバムを見返すのもおすすめ"],
 ["手料理やおうちカフェで気分が上がる日。温かい飲み物を用意しよう","安心できる人に甘えていい日。ひとりで抱え込まないでね","次の休みの計画を立てると心が整う日。おうちでゆっくりプランを"]],
// 5 楽しむ
[["新しい趣味に出会えそうな日。ちょっと気になっていたことに挑戦を","遊びも趣味も楽しめる日。おしゃれして出かけると気分が上がるよ","気分転換が運を開く日。好きな曲を聴きながら通勤してみて"],
 ["あなたの魅力が輝く日。自信を持って自分らしくふるまってね","楽しいことが重なりそうな日。誘いには前向きに乗ってみて","遊び心がアイデアにつながる日。真面目になりすぎなくて大丈夫"],
 ["創作や手作りがはかどる日。写真やイラストで気持ちを形にしてみて","ときめきを大切にしたい日。かわいい物を身につけて出かけよう","がんばった自分に小さなプレゼントを。スイーツひとつでも幸せ度アップ"]],
// 6 整える
[["段取り上手になれる日。朝のうちにやることリストを作っておこう","体のメンテナンスにいい日。ストレッチや早寝で調子を整えて","デスクまわりを整えると仕事もはかどる日。不要な書類は処分してね"],
 ["コツコツ型の努力が実る日。目の前の作業にていねいに向き合って","頼まれごとが増えそうな日。できる範囲を見極めて引き受けよう","疲れがたまりやすい日。休憩をこまめにとって、水分補給も忘れずに"],
 ["小さな改善が大きな成果につながる日。いつもの手順を見直してみて","人の役に立てる日。さりげないサポートが感謝されそう","食生活を整えるのにぴったり。野菜たっぷりのごはんで体をいたわって"]],
// 7 人とのご縁
[["新しい出会いが期待できる日。初対面の人とも気軽に話してみて","パートナーや大切な人との時間を大事にしたい日。素直な気持ちを伝えよう","人との距離感を見直す日。無理に合わせず、心地いい関係を選ぼう"],
 ["相手の立場に立つとうまくいく日。ひと言の気づかいが信頼につながる","意見がぶつかりやすい日。まず相手の話を最後まで聞いてみて","協力すると早く片づく日。ひとりでがんばらず、まわりを頼ってね"],
 ["ご縁がつながりやすい日。紹介や誘いには前向きに応じてみて","人の言葉に心が動く日。いいと思ったアドバイスは取り入れよう","人間関係の小さなモヤモヤを手放す日。深呼吸して気持ちを切り替えて"]],
// 8 深める
[["集中力が高まる日。むずかしい作業は今日まとめて取り組もう","大切な人との信頼が深まる日。本音で話すと距離が縮まりそう","気持ちを切り替えるのにいい日。終わったことはそっと手放してね"],
 ["隠れていたチャンスに気づける日。いつもの景色をじっくり見てみて","聞き上手になれる日。相談されたら、じっくり聞いてあげると喜ばれるよ","エネルギーを使いすぎないで。夜は早めに休んで回復しよう"],
 ["お金の管理や契約ごとを見直すのにいい日。細かい部分まで確認を","研究心がさえる日。気になることはとことん調べてみて","心のデトックスの日。モヤモヤを書き出すとすっきりするよ"]],
// 9 視野を広げる
[["新しい知識が力になる日。気になる本や動画で学んでみて","旅行の計画を立てるのにぴったり。行きたい場所をリストアップしよう","考え方を少し変えると道が開ける日。いつもと逆の発想を試してみて"],
 ["遠くの人とのご縁がある日。久しぶりの人に連絡してみると◎","向上心が高まる日。資格や勉強の目標を立てるのにぴったり","いつもと違うランチの店を選ぶと小さな発見が。冒険心を大切に"],
 ["前向きな気持ちが運を呼ぶ日。明るい言葉を口ぐせにしてみて","自由な発想が評価される日。思い切って意見を出してみよう","次の目標を考える日。半年後の自分を想像してワクワクしよう"]],
// 10 評価される
[["目標に向けてスタートを切るのにいい日。最初の一歩を踏み出そう","仕事での存在感が高まる日。責任ある役割を任されても大丈夫","これまでの努力をふり返る日。できたことをちゃんと認めてあげて"],
 ["上の人からの評価が上がりそうな日。ていねいな仕事ぶりが光るよ","忙しさのピークの日。優先順位をつけて、ひとつずつ片づけよう","プレッシャーを感じやすい日。完璧を目指しすぎず、7割で合格に"],
 ["リーダーシップを発揮できる日。後輩へのひと言が頼りにされそう","キャリアについて考えるのにいい日。やりたいことを書き出してみて","仕事を早めに切り上げるのが吉。オンとオフの切り替えを大切に"]],
// 11 仲間
[["新しいグループやコミュニティにご縁がある日。参加してみると楽しいかも","友だちとの時間で元気が出る日。気軽にお茶に誘ってみて","SNSの整理にいい日。心地いいつながりだけを残していこう"],
 ["みんなで協力すると大きな力になる日。チームワークを大切に","理想や夢を語り合うと前に進める日。仲間と未来の話をしてみて","人づきあいに少し疲れたら、ひと息ついて。自分のペースを守ってね"],
 ["新しい情報が仲間から入ってくる日。アンテナを立てておこう","ちょっとした親切が自分に返ってくる日。やさしさを惜しまずに","未来の計画を見直す日。今の自分に合った目標に調整してみて"]],
// 12 ひと休み
[["ひとりの時間で心が整う日。好きな音楽を聴いてリラックスして","静かに過ごすほど運がたまる日。夜は早めにベッドへ","気持ちのリセットに最適な日。来月に向けて心の準備をしよう"],
 ["見えないところでのがんばりが実を結ぶ日。陰の努力を信じて","直感や夢にヒントがありそうな日。気になったことはメモを","疲れを感じたら無理せず休んで。ゆっくり眠るのが一番の開運"],
 ["人にやさしくできる日。困っている人にそっと手を差し伸べて","瞑想やストレッチで心と体をほぐす日。深呼吸を意識してみて","次のスタートに向けて準備する日。部屋の片づけで気持ちも軽く"]]];
// ラッキーアイテム:[月のハウス]×[デーカン]=36通り
const FITEM=[["お気に入りのリップ","新しいヘアアクセ","手鏡"],["お財布","小銭入れ","ちょっといいチョコ"],["ボールペン","付せん","イヤホン"],["マグカップ","アロマ","ルームスプレー"],["アクセサリー","カラフルな小物","ネイル"],["ハンドクリーム","ミネラルウォーター","エコバッグ"],["ハンカチ","ペアの物","名刺入れ"],["香水","黒い小物","手帳"],["本","ガイドブック","カメラ"],["腕時計","スケジュール帳","ジャケット"],["スマホケース","ステッカー","モバイルバッテリー"],["ブランケット","ハーブティー","アイマスク"]];
// 家族のひとこと(金星のハウス)・仕事のひとこと(火星のハウス)
const FLOVE=["ふたりで話す時間が運を呼ぶよ", "ちょっとしたおみやげが喜ばれそう", "軽いLINEで気持ちがつながるよ", "おうちごはんでほっこりできそう", "ふたりで笑い合える日", "さりげない気づかいが伝わるよ", "ふたりの時間を大切にね", "ゆっくり話すと絆が深まりそう", "ふたりのおでかけ計画が楽しい日", "しっかり者のあなたが頼りにされそう", "ふたりの共通の趣味が盛り上がりそう", "言わなくても伝わる安心感がある日"];
const FWORK=["自分から動くと流れが変わるよ","コストやお金の管理に力を注いで","連絡や調整をスピーディーに","足元を固めるのに力を使おう","アイデア勝負で力を発揮できそう","細かい作業にエネルギーを注いで","相手との交渉や協力がカギ","根気が必要な仕事で底力が出るよ","新しい分野への挑戦が吉","目標に向かって全力投球できそう","チームで動くとはかどるよ","裏方の作業が実を結びそう"];
const FPHASE=[["🌑","新月","新しいことを始める合図"],["🌒","三日月","小さな一歩を積み重ねる時"],["🌓","上弦の月","行動を加速させる時"],["🌔","満ちていく月","仕上げに向かう時"],["🌕","満月","成果が形になる時"],["🌖","欠けていく月","感謝して分かち合う時"],["🌗","下弦の月","手放して整える時"],["🌘","有明の月","休んで次に備える時"]];

// ===== 占いの文章(増量版) =====
// 家族(夫婦):[★段階4(★5/★4/★3/★1-2)]×[月と金星の角度6(重なる/60°/90°/120°/180°/なし)]×8 = 192
const FLOVE2=[[["ふたりの仲が最高潮！笑顔で「おかえり」を言ってみて", "ちょっとおしゃれして、ふたりで出かけるといい日に", "あなたの一言でふたりがもっと笑顔になりそう。素直に伝えてね", "おでかけに誘われたら迷わずOKしてみて", "ふたりで笑い合える時間がたっぷりの日", "手をつないで歩くと、気持ちがもっと近づくよ", "「いつもありがとう」を伝えると、とびきりの笑顔が返ってきそう", "ふたりの記念の写真を見返すと、あったかい気持ちになれるよ"], ["ちょっとした会話から楽しい話が広がりそう", "LINEのひと言がうれしいきっかけに。軽いメッセージを送ってみて", "共通の話題で盛り上がれる日。旅行の思い出話をしてみて", "ふたりの次の楽しみを決めるのにいい日", "何気ないおしゃべりが、今日いちばんの楽しみになりそう", "行ってみたいお店の話で盛り上がれる日", "ちょっとした冗談で、ふたりの空気がぐっとやわらぐよ", "次のお休みの計画を立てると、わくわくが倍になるよ"], ["夫婦運は好調。でも張り切りすぎず相手のペースにも合わせてね", "勢いで言いすぎないように。ひと呼吸おくともっとうまくいくよ", "期待しすぎず自然体でいるのがいちばん", "小さなすれ違いも笑顔ですぐ解消できるよ", "うれしい気持ちが先走りがち。相手の話も最後まで聞いてね", "張り切って準備しすぎず、半分くらいで大丈夫", "気分が上がる日こそ、言葉づかいはやさしくね", "ちょっと押しが強くなりがち。相手の返事を待ってみて"], ["自然体のあなたが一番すてきな日。無理せずいこう", "やさしさが伝わる日。ちょっとした気づかいがふたりを育てるよ", "ふたりの時間がとびきり楽しくなりそう", "思いがけないうれしい連絡が届くかも", "そばにいるだけで心が満たされる日", "ふたりの息がぴったり合う日。家事もさくさく進むよ", "一緒にごはんを作ると楽しい時間になりそう", "ふたりのさりげない気づかいに、ほっこりできる日"], ["相手の気持ちに寄り添うと、ぐっと心が近づくよ", "聞き役になると喜ばれるよ。相手の話をじっくり聞いて", "いつも見てくれているやさしさに気づける日", "向き合う時間を作るとふたりの関係がもう一段深まるよ", "相手の「好き」に乗っかってみると、新しい楽しさが見つかるよ", "いつもと違う目線で相手を見ると、すてきな発見がありそう", "相手の話にうなずくだけで、気持ちがちゃんと伝わるよ", "ふたりのちがいが、いいバランスになっていると気づける日"], ["あなたのご機嫌がおうちを明るくする日", "好きな香りをまとうと、ふたりの空気もふんわり", "お気に入りの服で過ごすと会話も弾みそう", "心に余裕がある日。やさしい言葉がふたりをあたためるよ", "ゆったりした気持ちでいると、ふたりの時間もおだやかに", "お部屋に花や緑を置くと、ふたりの空気がやさしくなるよ", "あなたの笑顔が、ふたりのいちばんの元気のもと", "気負わず過ごすほど、ふたりの仲がよくなる日"]], [["あたたかい一日。ふたりの好きなおやつを用意してみよう", "目が合ったら笑顔を忘れずにね", "素直な気持ちが伝わりやすい日。ありがとうを言葉にして", "おそろいの物を使うとふたりの運が上がるよ", "ふたりの好きなものを一緒に楽しめる日", "ありがとうの気持ちを小さなメモで伝えてみて", "一緒に散歩すると、話がはずみそう", "おいしいコーヒーやお茶を2人分いれてみよう"], ["気軽なおしゃべりが楽しい日。自分から話しかけてみて", "スタンプひとつでも気持ちは伝わるよ", "「今日どうだった？」の一言から会話が広がりそう", "趣味の話でふたりの距離が縮まりそう", "ちょっとした報告が、うれしい会話につながるよ", "おもしろかったことを話すと、笑い合える日", "写真を1枚送るだけで、気持ちがつながるよ", "相手の予定を聞いてあげると、喜ばれそう"], ["言葉が少し強くなりがち。やわらかい言い方を意識すれば順調", "返信が遅くても気にしすぎないで。相手も忙しいだけかも", "予定が変わっても、おおらかに受け止めればうまくいくよ", "焦らずゆっくりが吉。答えを急がないでね", "ささいなことで言い合いになりそうなら、話題を変えてみて", "細かいことは気にしすぎないのが今日のコツ", "疲れているときは、早めに休むとふたりともごきげんに", "正しさより、やさしさを選ぶとうまくいくよ"], ["一緒にいて安心できる時間を大切に", "さりげないやさしさが相手の心に届くよ", "おいしいものを一緒に食べると仲が深まりそう", "自然な流れに任せるとうまくいく日", "ふたりのいつものペースが心地いい日", "お気に入りのおかずを一品作ってみて", "一緒にテレビを見て笑う時間が、ふたりの栄養に", "肩の力を抜いて過ごすと、ふたりの空気がやわらぐよ"], ["相手の立場で考えると、すれ違いがなくなるよ", "ふたりの違いを楽しめると関係がもっとよくなるよ", "ちょっとした頼みごとが会話のきっかけに", "相手のいいところを口に出してほめてみて", "相手のがんばりに気づいたら、ひと言ほめてみて", "おたがいのやり方を認め合うと、ぐっと楽になるよ", "ちょっと任せてみると、相手のやさしさが見えてくるよ", "相手の好きな話題をふると、会話がはずむよ"], ["いい感じの夫婦運。寝る前の「おやすみ」をちょっとやさしく言ってみて", "楽しそうに笑うあなたは、とっても魅力的だよ", "おうちを整えると、ふたりとも気持ちよく過ごせるよ", "ふたりでのんびりする時間がうれしい日", "おうち時間をていねいに過ごすと、ふたりとも満たされるよ", "ゆっくり朝ごはんを食べると、一日がおだやかに", "ふたりの予定は少なめがちょうどいい日", "いつものあいさつを、いつもより笑顔で"]], [["気持ちが表に出やすい日。素直さがかわいさになるよ", "ちょっぴり甘えたい気分。今日はふたりで支え合ってね", "大きなイベントはなくても、ふとした瞬間を楽しんで", "ふたりで食事をしながら今日のことを話してみて", "気持ちのアップダウンがある日。深呼吸しておだやかに", "相手にしてほしいことは、遠回しより素直に伝えて", "今日は小さなことに「うれしい」を見つけてみて", "甘えたいときは、ひと言「ぎゅっとして」で十分"], ["忙しくても「おつかれさま」の一言で心が近づくよ", "短いメッセージでも気持ちは伝わるよ", "話題に困ったら、今日あったことを聞いてみて", "帰る時間の連絡だけでも安心してもらえるよ", "話しかけるタイミングは、相手が落ち着いてからがおすすめ", "言葉が足りないと感じたら、ひと言つけ足してみて", "おみやげの話から会話が広がりそう", "短い会話でも、目を見て話すと伝わるよ"], ["気持ちが空回りしやすい日。今日は様子見がおすすめ", "相手の言葉を深読みしすぎないでね", "ケンカになりそうなら一晩おいてから話そう", "自分の気持ちを日記に書くと整理できるよ", "今日はモヤモヤを持ち越さないで。早めに寝ちゃおう", "言いたいことはメモにして、落ち着いてから伝えよう", "相手のちょっとした一言に反応しすぎないでね", "家事の分担でもめそうなら、今日は自分ができる分だけで"], ["ゆっくり話せる時間がふたりを育てるよ", "夫婦のやさしさを感じられる日", "相手のペースに合わせるとおだやかに過ごせるよ", "思いやりのひと言が一番のプレゼントになるよ", "ふたりでおだやかに過ごせる日。のんびりいこう", "おそろいの飲み物で、ほっとひと息", "一緒に温かいものを食べると、心もほぐれるよ", "今日の出来事を話すと、ちょうどいい距離感に"], ["相手に求めすぎないのがコツ。期待は少し控えめに", "それぞれの時間を過ごすのも大切だよ", "自分と相手の気持ち、どちらも大切にしてね", "意見が違っても、まずは受け止めてみて", "相手は相手、自分は自分。ちょうどいい距離が大切な日", "ひとりで過ごす時間も、ふたりのためになるよ", "気になることは、責めずに聞いてみてね", "おたがい忙しい日。気づかいの一言だけで十分"], ["夫婦運はおだやか。ひとりの時間も楽しむと、ふたりの時間がもっと楽しくなるよ", "無理に盛り上げなくて大丈夫。今日はふたりでのんびりが正解", "あたたかい飲み物でほっとひと息。心をふんわりさせて", "今日は自分を好きになる練習の日だよ", "今日は自分のごきげんを先にとろう", "好きな入浴剤で、ゆっくりリラックスしてね", "早めにパジャマに着替えて、のんびりモードで", "がんばった自分を、甘いおやつでねぎらって"]], [["気持ちが揺れやすい日。ひとりで抱え込まないでね", "今日は甘いものでご機嫌に。ふたりの時間は明日からでOK", "さみしい気分の時は、ふたりで素直に話してみて", "笑顔でいるだけで十分。がんばりすぎないでね", "気持ちが沈みがちな日。あったかい毛布にくるまって", "涙が出そうなときは、がまんしなくていいよ", "今日は人と比べず、自分のペースで", "ちょっと疲れてるだけ。早めに休めば大丈夫"], ["返信は急がなくて大丈夫。落ち着いてから送ろう", "軽いあいさつだけでも、気持ちはちゃんと届くよ", "夫婦での何気ないおしゃべりで、心が軽くなるよ", "小さな会話で心がほっとする日", "メッセージは短くても大丈夫。気持ちは伝わってるよ", "今日は話すより、そばにいるだけで十分", "スタンプひとつで、ほっとしてもらえるよ", "無理に会話を続けなくても大丈夫な日"], ["すれ違いに注意。大事な話はまた今度にしよう", "イライラしたら深呼吸。言葉を飲みこむのも優しさ", "誤解されやすい日。言葉はていねいにね", "今日は自分の心の手当てを優先して", "売り言葉に買い言葉に注意。今日は一歩引いてね", "疲れているときの話し合いは、明日に回そう", "気持ちがとがったら、まず温かい飲み物を", "今日は言葉より、行動でやさしさを伝えよう"], ["そばにいる人のやさしさに気づける日", "無理しない関係が一番。自然体でいてね", "ありがとうを伝えると、心があったかくなるよ", "心がつかれたら、安心できるおうちでゆっくりね", "何もしない時間も、ふたりにとって大切だよ", "ありがとうの一言で、空気がやわらぐよ", "安心できる場所でゆっくり過ごしてね", "今日はふたりでぼーっとする日にしよう"], ["相手の言動が気になっても、今日は流してOK", "比べないことが幸せのコツ。ふたりのペースで", "すれ違いの日でも気持ちはつながっているよ", "ひとりの時間も、ふたりを育てる大切な時間だよ", "相手の機嫌は相手のもの。気にしすぎないでね", "気持ちのすれ違いは、時間がたてば自然に戻るよ", "今日は距離をとるのもやさしさのひとつ", "相手に合わせすぎず、自分を守ってね"], ["今日はひと休み。ゆっくり眠ると運気が回復するよ", "今日は自分をいちばん大切にしてあげて", "温かいお風呂で心も体もほぐしてね", "明日はきっといい日。今日はのんびりで大丈夫", "今日はいつもより早く眠ろう。明日はきっと晴れやか", "好きなものを食べて、心に栄養をあげてね", "がんばらない日があってもいいんだよ", "ほっとできる香りで、ゆっくり休もう"]]];
// 仕事:[★段階4]×[月と火星の角度6]×8 = 192
const FWORK2=[[["やる気満々！むずかしい仕事にも挑戦できそう", "行動力が光る日。思いついたらすぐ動いてOK", "リーダーシップを発揮できるよ。まわりを引っ張ろう", "集中力が抜群。大事な作業は早めの時間にまとめて", "今日のあなたなら、ちょっとむずかしい案件もこなせそう", "思いきった判断がいい方向に転がる日", "朝いちばんの仕事がうまくいくと、一日いい流れに", "まわりを元気にするムードメーカーになれる日"], ["段取りがぴたりとはまる日。予定通りに進むよ", "チームワークがばっちり。声をかけ合うとはかどるよ", "提案が通りやすい日。アイデアを出してみて", "頼んだことがすぐ返ってきて、仕事がスムーズ", "引き継ぎや共有がスムーズにいく日", "ちょっとした気配りがチームを助けるよ", "ほうれんそうがぴたっと決まる日", "いいアイデアは忘れないうちにメモしておこう"], ["絶好調だけど、急ぎすぎのミスにだけ気をつけて", "勢いがあるぶん、言葉がきつくならないよう注意", "予定外の対応が入っても、今日のあなたなら大丈夫", "調子がいい日こそ、休憩もしっかりとってね", "やる気十分。でもひとりで抱えこみすぎないでね", "テンポよく進むぶん、最後の確認だけ念入りに", "がんばりすぎて休憩を忘れないようにね", "調子に乗りすぎず、ほどほどのペースが吉"], ["努力が成果につながる日。ほめられるかも", "仕事がサクサク進んで、早めに終われそう", "得意なことで力を発揮できるよ", "まわりから頼りにされる日。自信を持って", "今までの積み重ねが光る日。自信を持って", "お客さまの笑顔に元気をもらえる日", "段取りよく進んで、気持ちよく終われそう", "後輩のフォローがうまくいって感謝されるかも"], ["人との調整がうまくいく日。相手の意見も聞いてね", "交渉ごとがうまくいく日。笑顔で話してみて", "後輩へのアドバイスが喜ばれそう", "お客さまとのやりとりで感謝されるかも", "相手の気持ちをくみとった対応が評価される日", "むずかしいお客さまにも、落ち着いて対応できるよ", "チームの意見をまとめる役がぴったり", "ていねいな説明で、相手がぐっと安心してくれるよ"], ["いつもの仕事をていねいに。それが評価につながるよ", "安定して力を出せる日。コツコツ進めよう", "手際がよくなる日。小さな改善を試してみて", "落ち着いて集中できて、仕事がはかどるよ", "ふだん通りの仕事ぶりが、しっかり信頼につながる日", "気持ちよく働ける日。笑顔であいさつしよう", "ミスなく一日を終えられそう", "落ち着いた対応で、まわりも安心してくれるよ"]], [["エネルギーがある日。後回しにしてたことに手をつけよう", "前向きな気持ちで仕事に向かえるよ", "スピード勝負の仕事に強い日", "自分から動くと流れがよくなるよ", "勢いのある日。たまっていた仕事を一気に片づけよう", "挑戦したかったことに一歩ふみ出せる日", "てきぱき動けて気持ちいい一日", "決めるのが早いほど、うまくいく日"], ["連絡や報告をこまめにすると信頼アップ", "同僚との協力で仕事が早く片づくよ", "メモをとっておくと後で役立つよ", "ちょっとした相談で問題が解決しそう", "ひと言の確認でトラブルを防げるよ", "相談すると、思わぬヒントがもらえそう", "同僚との雑談からいいアイデアが生まれそう", "返事を早めにすると、仕事が回りやすいよ"], ["小さなトラブルも早めに対処すれば問題なし", "焦りは禁物。ひとつずつ確実にね", "ダブルチェックで安心。確認を忘れずに", "予定がずれても慌てずに、優先順位を決めよう", "忙しくなりそう。休憩は先に確保しておこう", "思いこみに注意。一度立ち止まって確認を", "時間に追われても、あいさつは笑顔でね", "トラブルが起きても、ひとつずつ落ち着いて"], ["仕事の流れがよくて気持ちよく働けるよ", "得意な作業から始めると調子が出るよ", "ていねいな対応がいい結果を生むよ", "今日のがんばりはちゃんと見てもらえてるよ", "ほどよい忙しさで集中できる日", "ていねいな仕事ぶりが、ちゃんと伝わるよ", "まわりとの息がぴったり合う日", "笑顔の対応が、相手の心に残りそう"], ["意見が分かれたら、まず相手の話を聞いてみて", "チームでの話し合いが実りある時間に", "人に任せる勇気も大切。頼ってみよう", "相手の立場に立った説明がうまくいくよ", "人に教えることで、自分の理解も深まるよ", "相手の都合を聞いてから動くとスムーズ", "ちがう意見の中に、いいヒントがありそう", "ていねいに伝えれば、ちゃんとわかってもらえるよ"], ["淡々とこなせる日。ルーティンを大切に", "デスクやロッカーを整えると集中できるよ", "自分のペースがいちばん。急かされても深呼吸してから動こう", "小さな達成感を積み重ねよう", "いつもの手順を見直すと、ちょっと楽になるよ", "落ち着いて取り組めば、ミスなく終われる日", "一日の終わりに、明日の準備をしておこう", "水分補給を忘れずに。集中が続くよ"]], [["やる気が空回りしやすい日。できることからね", "力みすぎないのがコツ。肩の力を抜こう", "急ぎの仕事は早めに。後半はペースダウン", "気合いより確認。ていねいさが大事な日", "気持ちが先走りがち。まずはやることリストを", "やる気が続かないときは、小さな作業からね", "がんばりすぎより、ほどほどが正解の日", "急がば回れ。確認しながら進もう"], ["困ったら早めに相談すると楽になるよ", "メールの見直しでミスを防げるよ", "ひとりで抱えず、まわりと分担しよう", "段取りを書き出すと気持ちが整うよ", "メモをとりながら聞くと、ミスを防げるよ", "わからないことは、その場で聞いちゃおう", "連絡はひと言多めにすると安心", "苦手な作業は午前中に終わらせよう"], ["予定外のことが起きやすい日。余裕をもって行動を", "イライラしたら水を一杯。落ち着いていこう", "言い方ひとつで印象が変わる日。やわらかくね", "ミスしても大丈夫。すぐ報告すれば問題なし", "予定がくるっても、笑顔で乗り切れば大丈夫", "トラブルは早めの報告がいちばん", "焦ったときこそ、深呼吸をひとつ", "今日は「完璧」より「まちがえない」を目指そう"], ["まわりのサポートに助けられる日。感謝を伝えて", "いつもの作業がスムーズに進む日。終わったら小さく自分をほめてね", "無理しなければ、ちゃんと結果はついてくるよ", "経験が役に立つ日。自分を信じて", "いつもの仕事を淡々と。それで十分な日", "ちょっと助けてもらったら、ありがとうを", "ペースを守れば、ちゃんと終わるよ", "できることを確実に。それがいちばん強い日"], ["相手のペースに振り回されないように", "お願いごとは具体的に伝えるとうまくいくよ", "意見がぶつかっても、感情的にならずにね", "聞き上手でいると、仕事がスムーズに", "相手の言い方が気になっても、聞き流してOK", "頼まれごとは、できる範囲で引き受けよう", "話がかみ合わないときは、紙に書いて整理しよう", "意見を言うときは、やわらかいクッション言葉を"], ["今日は守りの日。いつもの仕事をきっちりと", "体力を温存して、早めに帰ろう", "ゆっくりでも確実に進めていこう", "小さなことから片づけると気分がすっきり", "今日は無理せず、定時を意識しよう", "休憩時間はしっかり休んでね", "小さな片づけで、気分がすっきり", "今日できなかったことは、明日にまわして大丈夫"]], [["疲れがたまりやすい日。休憩をしっかりとってね", "がんばりすぎ注意。できる範囲で十分だよ", "今日はペース配分が大切。無理しないで", "エネルギー切れに注意。おやつで元気チャージ", "今日は体調第一。無理は禁物だよ", "集中が切れたら、ちょっと席を外してリセット", "疲れたらあまいもので、ひと休み", "がんばりすぎないのが、今日のいちばんのお仕事"], ["困ったら素直にヘルプを出して大丈夫", "まわりのやさしさに甘えていい日", "確認をこまめにするとトラブルを防げるよ", "今日は報告・連絡・相談を大切に", "ひとりで悩まず、まわりに声をかけてね", "わからないことは聞けばいいんだよ", "確認をくり返すほど、あとで楽になるよ", "今日はメモがあなたを助けてくれるよ"], ["トラブルに巻き込まれやすい日。落ち着いて対応を", "焦らなくて大丈夫。深呼吸してから動こう", "言い返したくなっても、一度飲みこんでね", "うまくいかなくても自分を責めないでね", "うまくいかない日もあるよ。気にしすぎないで", "言い返すより、いったん持ち帰って考えよう", "ミスしても、それで全部がだめになるわけじゃないよ", "今日は自分を守ることを優先してね"], ["いつもより少しゆっくりでも大丈夫", "できたことを数えると元気が出るよ", "味方は必ずいるよ。ひとりじゃないからね", "ていねいにやれば、ちゃんと伝わるよ", "ゆっくりでも、ちゃんと前に進んでるよ", "いつもがんばってる自分を、ほめてあげて", "まわりに味方がいることを思い出してね", "小さな「できた」を大切にしよう"], ["人間関係で疲れたら、ひと息ついて", "苦手な人とは必要なことだけ話せばOK", "今日は聞き流すのも大切なスキルだよ", "自分の気持ちを守ることを優先してね", "気の合わない人とは、深入りしなくてOK", "今日はひとりで黙々とできる仕事を選ぼう", "人の言葉は半分くらいで聞いておこう", "自分のペースを守るのも大事な仕事だよ"], ["今日は最低限でOK。早く帰ってゆっくりしよう", "定時で帰るのを目標にしよう", "仕事のあとはカラオケや甘いものでリフレッシュ", "がんばった自分に、甘いおやつを用意しておこう", "今日はやることを最低限にしぼろう", "帰ったら、ゆっくりお風呂に入ろうね", "明日のために、今日は早めに休もう", "おつかれさま。今日はそれだけで十分だよ"]]];
// 月のひとこと:[月の暦の日数30]×4 = 120
const FMOON=[["願いごとを書くと叶いやすいタイミング", "新しい手帳やノートを使い始めるのにぴったり", "今日決めたことは長く続きそう", "気持ちを新しくするのにいい日"], ["小さな目標をひとつ決めてみよう", "始めたいことをメモしておこう", "やりたいことを口に出してみよう", "小さな一歩がいい流れを作るよ"], ["新しい習慣のスタートに向いてるよ", "やりたいことリストを見返してみて", "はじめての場所に行くと運が開けそう", "朝の習慣をひとつ足してみて"], ["芽が出始める時。焦らず育てていこう", "気になることに一歩近づいてみて", "焦らず少しずつ育てていこう", "人の話からいいヒントがもらえそう"], ["行動するほど運が育つよ", "情報集めがはかどる日", "動くほどいい流れになる時", "調べものがはかどる日"], ["自分への投資が実を結ぶ時期", "お気に入りの物を手入れしよう", "自分を大切にするほど運が育つよ", "身のまわりの物を整えてみよう"], ["決断のタイミング。迷ったら直感で", "やるべきことを1つ片づけよう", "迷ったら直感を信じて", "ひとつ片づけるとすっきりするよ"], ["行動を加速させる時", "壁にぶつかっても工夫で越えられるよ", "気持ちを切りかえるのにいい日", "今やっていることを見直してみて"], ["勢いに乗っていい日", "計画を少し調整するとうまくいくよ", "ちょっとした工夫が役に立つ日", "まわりの声に耳をかたむけてみて"], ["学んだことを試してみよう", "人との交流でヒントがもらえるよ", "コツコツ続けたことが形になってくるよ", "ていねいな暮らしを楽しもう"], ["仕上げに向けて準備を整えよう", "足りないものを書き出してみて", "流れにのって動ける日", "うれしいお誘いがありそう"], ["努力が形になり始めるよ", "もうひと押しで目標に届きそう", "自分をほめてあげたい日", "お散歩や読書で、のんびり時間を過ごしてみて"], ["細かいところを磨くと完成度アップ", "体調管理を忘れずにね", "実りを感じられる時", "もうすぐ満月。気持ちを整えておこう"], ["満月前のわくわく期間。楽しみを用意しよう", "気持ちが高まりやすいから深呼吸も大切", "気持ちが満ちてくる時。ありがとうを伝えよう", "思いが伝わりやすい日"], ["がんばりが実る時。自分をほめてあげて", "感情が高ぶりやすい日。ゆったり過ごしてね", "気持ちがあふれやすい日。深呼吸を", "満月の夜は空を見上げてみて"], ["満月の余韻。うれしいことを人とシェアして", "月を眺めて心をリセットしよう", "感謝の気持ちを言葉にしてみよう", "うれしい知らせが届くかも"], ["感謝を伝えると運がめぐるよ", "手に入れたものを大切に味わおう", "手放すと楽になることがありそう", "いらない物を1つ処分してみて"], ["ためこんだものを少しずつ手放そう", "ありがとうを言葉にする日", "人にやさしくすると運がめぐるよ", "おすそわけで笑顔が広がりそう"], ["人に教えると自分の学びも深まるよ", "おすそわけで運気アップ", "ゆっくり休むほど運が戻るよ", "夜はスマホを置いて早めに休もう"], ["いらない予定を整理するといいよ", "肩の力を抜いてゆっくりと", "ふり返るのにいい時", "日記をつけると気持ちが整うよ"], ["振り返りの時期。できたことを数えよう", "不要な物を1つ処分してみて", "気持ちを整理するのにいい日", "引き出しをひとつ片づけてみて"], ["手放して整える時", "部屋の片づけで気持ちもすっきり", "予定は少なめがちょうどいい日", "おうちでゆっくり過ごすのが吉"], ["生活リズムを整えよう", "スマホを置く時間をつくるのもおすすめ", "体をいたわるのにいい日", "ストレッチで体をほぐそう"], ["心と体のメンテナンスを", "温かい飲み物でほっとひと息", "ひと区切りつけるのにいい時", "やり残したことをひとつ片づけよう"], ["次に向けて休む準備をしよう", "早寝が一番の開運法", "次の準備を始めるのにいい日", "新しい月のやりたいことを考えてみて"], ["静かな時間で直感がさえるよ", "夢の内容をメモしてみて", "静かな時間がひらめきをくれるよ", "早寝早起きで運を整えよう"], ["休んで次に備える時", "ストレッチで体をゆるめよう", "心を休めるのにいい日", "好きな香りでリラックスしてね"], ["次の新月に向けて願いを考えよう", "お風呂でゆっくりデトックス", "新月前。心の中をからっぽにしよう", "今月の自分をねぎらってあげて"], ["終わりは始まりの準備。焦らずに", "1か月のがんばりを自分でねぎらって", "お部屋の空気を入れかえよう", "願いごとを考えておこう"], ["新月直前。心を空っぽにしてみて", "やり残したことを1つ片づけよう", "新しい始まりの準備ができる日", "来月の楽しみをひとつ決めてみて"]];
// ラッキーアイテム:月の位置(3°ごと)で120種類
const FITEM2="お気に入りのリップ,新しいヘアアクセ,手鏡,お財布,小銭入れ,ちょっといいチョコ,ボールペン,付せん,イヤホン,マグカップ,アロマオイル,ルームスプレー,ネックレス,カラフルなポーチ,ネイル,ハンドクリーム,ミネラルウォーター,エコバッグ,ハンカチ,おそろいの物,名刺入れ,香水,黒い小物,手帳,文庫本,ガイドブック,カメラ,腕時計,スケジュール帳,ジャケット,スマホケース,ステッカー,モバイルバッテリー,ブランケット,ハーブティー,アイマスク,リップクリーム,シュシュ,折りたたみ傘,マフラー,手袋,ニット帽,キーホルダー,ぬいぐるみ,パスケース,ヘアピン,ピアス,イヤリング,指輪,ブレスレット,ミニタオル,ウェットティッシュ,のど飴,キャンディ,クッキー,ドライフルーツ,ナッツ,紅茶のティーバッグ,カフェラテ,はちみつ,いちごのお菓子,マカロン,シール,マスキングテープ,色えんぴつ,スケッチブック,レターセット,ポストカード,しおり,ノート,シャープペン,蛍光ペン,クリップ,ミニ財布,キーケース,ハンドミラー,コーム,ヘアブラシ,ヘアオイル,ボディミスト,入浴剤,キャンドル,ルームシューズ,パジャマ,湯たんぽ,ネックピロー,サングラス,帽子,スニーカー,トートバッグ,ショルダーバッグ,リボン,パールの小物,ハート柄の物,星柄の物,花柄の物,チェック柄の物,ストライプの物,水玉の物,ピンクの小物,水色の小物,白い小物,ラベンダー色の小物,ミントグリーンの小物,ゴールドの小物,シルバーの小物,お守り,四つ葉モチーフ,クマのグッズ,ねこのグッズ,うさぎのグッズ,観葉植物,一輪の花,フルーツ,おにぎり,温かいスープ,ホットミルク,ストール,カーディガン,手作りのお弁当".split(",");
// 金運:[★段階4]×[月と木星の角度6(重なる/60°/90°/120°/180°/なし)]×8 = 192
const FMONEY=[[["臨時収入の予感！ポイントやキャンペーンもチェックして", "豊かさを感じる日。ポイントやクーポンがうれしく使えそう", "お金の流れが絶好調。家計を整えて、貯金を少し増やすのにいい日", "うれしいおごりやプレゼントがありそう", "思わぬところからうれしいお金の話が来そう", "お財布がほくほくになりそうな日", "日用品の買い置きがお得にできそう。リストを作ってから行こう", "使わずにすんだお金は貯金へ。小さな積み重ねで運がめぐるよ"], ["お得な情報が入ってくる日。アンテナを立てておこう", "ポイントの期限を見直すと、ムダが減る日だよ", "人からの耳よりな話が金運アップにつながりそう", "ちょっとした工夫でお得が重なる日", "ポイント還元のチャンスを見逃さないでね", "お得なキャンペーンに気づける日", "まわりからの情報で、かしこく節約できそう", "アプリのクーポンが大活躍しそう"], ["金運は好調。でも勢いの買いすぎにだけ気をつけて", "気が大きくなりやすい日。予算を決めておくと安心", "いい物に出会えるけど、本当に必要か一度考えてね", "入ってくる運は強め。使うのはほどほどに", "お金の運は強め。でも勢い任せの買い物は控えめに", "いい物に出会っても、一度お財布と相談してね", "楽しい出費が増えそう。上限だけ決めておこう", "うれしい気分でつい使いすぎないようにね"], ["お金の巡りがスムーズな日。払うものもすっきり片づくよ", "おうちごはんがいつもよりおいしく感じる日", "貯金や家計の見直しがうまくいくよ", "長く使える物を選ぶと大満足の買い物に", "家計のやりくりがうまくいく日", "質のいい物を選ぶと、長く楽しめるよ", "引き落としの確認をすると、すっきり安心", "お金の計画を立てるのにぴったりの日"], ["人とのつながりから金運が広がる日", "誰かのためのお金が、うれしい形で返ってきそう", "ごちそうしたり、されたりで楽しい出費に", "友だちとのシェアやおすそわけで得をしそう", "人に喜ばれるお金の使い方が、運を呼ぶ日", "おすそわけが、まわりまわって返ってきそう", "ふたりのための出費は、満足度が高いよ", "ごちそうの気持ちが、うれしいお返しにつながるよ"], ["金運は安定してるよ。気になってた物の値段を、ちょっとチェックしておくといいかも", "お財布を整えるとさらに運気アップ", "レシートを整理すると思わぬ発見がありそう", "小さな得が積み重なる日", "お財布の中のレシートを出すと、運気がすっきり", "いつも通りのやりくりで、ちゃんと貯まる日", "小銭を貯金箱に入れると、ちょっといい気分に", "お金の流れが安定。貯金の目標を決めるのにぴったりの日"]], [["ちょっとうれしいお金の話がありそう", "必要な物だけメモしておくと、ムダづかいを防げる日", "お財布にゆとりを感じられる日", "ポイントがたまっていないか確認してみて", "ちょっとしたお得に恵まれる日", "思っていたより安く買えてうれしい日", "ポイントの使いどきかも。確認してみて", "ラッキーなお値引きに出会えそう"], ["比較してから買うとお得になる日", "セール情報をチェックすると◎", "フリマアプリで不用品が売れるかも", "家計簿アプリを見直すと節約のヒントが", "同じ物でも、比べると安いお店が見つかりそう", "買う前にクーポンを探すと◎", "まとめ買いがお得になる日", "セールのチラシに、うれしい発見がありそう"], ["予定外の出費があっても、許容範囲で収まりそう", "ついで買いに注意。リストを作ってからお店へ", "カード払いは使った額を確認しておこう", "衝動買いは一晩寝かせてから決めよう", "ちょっとした出費はあるけど、気にするほどじゃないよ", "買い物リストを持っていくとムダが減るよ", "レジ横のついで買いに注意", "支払いはまとめて確認しておくと安心"], ["お金の使い方に満足できる日", "必要な物をちょうどいい値段で買えそう", "甘いおやつひとつでも、じゅうぶん満たされる日だよ", "固定費の見直しがうまくいく日", "ほしい物と必要な物のバランスがとれる日", "必要な物だけ買えて、すっきりしそう", "ちょうどいいお値段の物に出会えるよ", "お金の使い方に自信を持てる日"], ["お金の貸し借りはきっちりしておこう", "割り勘の計算は早めにすっきりと", "人づきあいの出費は気持ちよく使ってOK", "プレゼント選びにセンスが光る日", "人づきあいのお金は、気持ちよく使うといいよ", "割り勘はその場で済ませるとすっきり", "贈り物は、気持ちが伝わる小さな物で十分", "人に合わせすぎず、自分の予算を守ってね"], ["地道な節約がちゃんと実る日", "水筒やお弁当でかしこく節約", "お財布の中のいらないカードを整理しよう", "まずまずの金運。ポイントカードを出し忘れなければ、ちゃんと得する日", "家計簿をつけると、意外な節約ポイントが見つかるよ", "今日はお弁当で、かしこく節約", "いつもどおりで◎。小銭を貯金箱に入れたら、金運がちょっぴり上向きに", "お財布をきれいにすると、気持ちもすっきり"]], [["欲しい気持ちが高まる日。ほんとうに必要か考えてね", "気分で買うと後悔しそう。今日は見るだけに", "おやつはひとつくらいがちょうどいいよ", "お財布の中身を確認してから出かけよう", "欲しい物は、カートに入れて一晩寝かせよう", "見るだけのお買い物を楽しむ日", "ゲームの課金は、上限を決めてからにしよう", "今日はお財布を開く前にひと呼吸"], ["お得そうな話は、よく確かめてから", "比べてから決めればムダづかいを防げるよ", "ネットショッピングはカートに入れて一晩おこう", "まとめ買いより必要な分だけにしよう", "お得そうでも、必要かどうかをもう一度考えて", "安さだけで選ぶと、あとで使わないかも", "定期購入やサブスクを見直してみて", "アプリの課金やサブスク、知らないうちに増えてない？"], ["予定外の出費に注意。少しよけいに持っておくと安心", "財布のひもがゆるみがち。予算を決めておこう", "セールの「今だけ」に流されないでね", "うっかり忘れ物で出費しないよう確認を", "「今だけガチャ」に注意！課金は一晩考えてから", "「限定」の言葉に弱くなりがち。落ち着いてね", "財布やカードの置き忘れに注意", "ストレス発散の買い物は、ほどほどに"], ["お財布は平和な日。自販機をやめて水筒にしたら、ちょっとだけ得するかも", "今あるもので工夫すると楽しい日", "家にあるものを使い切ると節約になるよ", "大きな買い物は今日でなくても大丈夫", "家にある物で工夫すると、楽しく節約できるよ", "課金しなくても楽しめる日。無料の範囲で遊ぼう", "使いかけの物を使い切ると、気分もすっきり", "大きな決断は、また今度で大丈夫"], ["つきあいの出費が増えそう。無理のない範囲でね", "おごりすぎに注意。気持ちだけで十分なことも", "貸したお金は返ってきにくいかも。慎重にね", "人に合わせた買い物はほどほどに", "まわりが課金してても、自分のペースでOK", "おごるより、気持ちのひと言で十分なことも", "人に頼まれた買い物は、金額を確認してからね", "まわりに流されない自分のペースを大切に"], ["金運は凪（なぎ）の日。ムダづかいしなければ、ちゃんと貯まっていくよ", "レシートを見返すとムダが見えてくるよ", "今日は「1日ゼロ円チャレンジ」にぴったり。できたら自分をほめてね", "小銭を貯金箱に入れてみよう", "課金の履歴を見返すと、ムダが見えてくるよ", "レシートを見返すと、ムダが見えてくるよ", "お財布の中身を数えておくと安心", "水筒を持っていくと、ちょっとした節約に"]], [["今日は買い物はお休みが吉。見るだけにしよう", "衝動買いしやすい日。カードは家に置いていくと安心", "ほしい物はメモだけして、また今度に", "お金より心のゆとりを大切にする日", "課金に注意！今日はガチャを回さないのが吉", "気分で買いたくなったら、まず深呼吸", "カードは持たずに出かけると安心", "ほしい物リストを書いて、見るだけにしよう"], ["うまい話には気をつけて。今日は決めないのが正解", "契約や申し込みは日を改めると安心", "ポイントやクーポンの期限だけ確認しておこう", "値段をよく見てから買うようにしてね", "アプリの課金ボタンは、今日は押さないでね", "うまい話は、いったん持ち帰って考えよう", "期限の近いポイントだけ確認しておこう", "値段の確認をいつもより念入りにね"], ["思わぬ出費に注意。大事な物の扱いはていねいに", "落とし物・なくし物に気をつけてね", "ストレス発散の買い物はほどほどに", "今日は財布を開く回数を減らすのがコツ", "イライラ課金に注意。ストレス発散は別の方法で", "思わぬ出費が出やすい日。大事な物はていねいに", "イライラ買いに注意。今日はがまんの日", "今日はお財布をしっかり閉めておこう"], ["お金を使わない楽しみを見つけよう", "家でゆっくりが一番の節約になる日", "持っている物を大切にすると運が戻ってくるよ", "無理せず、今あるもので十分だよ", "課金しなくても、今あるもので十分楽しめるよ", "おうちでゆっくりが、いちばんの節約", "持っている物を大切に使うと、運が戻ってくるよ", "今日は今あるもので十分だよ"], ["人に流されて出費しないように気をつけてね", "おつきあいは断っても大丈夫な日", "貸し借りは今日は控えよう", "見栄を張らないのが一番の金運アップ", "「みんなやってる」課金に流されなくて大丈夫", "断る勇気も、金運を守る力になるよ", "人の誘いには、無理せず乗らなくてOK", "貸し借りは今日はやめておこう"], ["今日はお財布を休ませる日にしよう", "家計を見直すにはいいタイミング", "小さな節約からコツコツと", "明日に向けて、お財布の中を整えておこう", "今日は課金お休みデー。お財布を休ませよう", "小さな節約をひとつだけやってみよう", "家計を見直すのにちょうどいい日", "今日はお金のことは考えすぎずに休もう"]]];
// ファーちゃんのひとこと:[順位12]×14 = 168
const FBEAR=[["1位だよ！今日はぜんぶ味方してくれる日🧸✨", "1位おめでとう！思いきって動いてみてね", "今日はいちばん輝ける日だよ。ずっと応援してる！", "1位！やりたかったこと、今日やっちゃおう", "最高の日だよ〜！笑顔でいると幸せが倍になるよ", "1位だよ。うれしいことは誰かとシェアしてね", "今日は主役の日！自信もって胸をはっていこう", "今日はなにをしてもうまくいきそう！いってらっしゃい🧸", "1位のママ、きらきらしてるよ✨", "いいことがあったら、帰ってきて教えてね🧸", "今日は自分に花まるあげてね💮", "最高の一日になりますように🍀", "1位だよ！おいしいものを食べてお祝いしよう", "ファーちゃんも今日はるんるんだよ🧸🎶"], ["2位だよ！かなりいい流れ。チャンスはつかんでね", "2位！あと少しで1位。笑顔でいけば大丈夫", "いい日だよ〜。やりたいことをやってみよう", "2位だよ。今日はちょっと欲張ってもいいかも", "追い風びゅんびゅんの日！一歩前に出てみて", "2位！いいニュースが届くかも。楽しみにしててね", "かなりいい日だよ。ごきげんで過ごそうね", "2位だよ！今日はいい知らせが届きそう", "かなりいい日！笑顔でいこうね🧸", "2位のママ、自信もっていこう！", "今日は前に進める日だよ", "いい風が吹いてるよ〜🍃", "2位！ちょっとだけ冒険してみよう", "うれしいことがひとつ待ってるよ🧸"], ["3位！表彰台だよ。自信もっていこうね", "3位だよ。いい感じの追い風が吹いてるよ", "上位の日！ちょっと背伸びしても大丈夫だよ", "3位！いつもよりちょっとだけ冒険してみて", "表彰台の日だよ。がんばった分ちゃんと返ってくるよ", "3位だよ〜。にこにこしてるといいことが寄ってくるよ", "いい流れの日！気になってたことに手をつけよう", "3位だよ！今日はいい流れにのれそう", "いい感じ〜！そのままのママでいこう🧸", "3位！ちいさな幸せを見つけてね", "今日はにっこり笑うと運がもっと上がるよ", "3位だよ。ていねいにいけばばっちり", "ママならきっと大丈夫！応援してるよ", "今日はちょっぴりいい日になりそう🧸"], ["4位だよ。おだやかに運が味方してくれる日", "4位！小さないいことがありそう。見逃さないでね", "いい調子だよ。いつものペースで大丈夫", "4位だよ。ていねいに過ごすほど運が育つよ", "上り調子の日！好きな音楽でテンションアップ", "4位！人にやさしくすると自分にも返ってくるよ", "いい感じの日だよ。ひとつ目標を決めてみて", "4位だよ！いい日になるよ", "いつものママが一番すてきだよ🧸", "4位！ちょっといいことがありそう", "今日はおだやかにすごせそう", "いい調子だよ〜。このままいこう", "4位だよ。お昼ごはんを楽しみにしてね", "ファーちゃんがついてるよ🧸"], ["5位！バランスのいい一日になりそう", "5位だよ。ていねいに過ごすともっとよくなるよ", "まずまずの日。好きなおやつでパワーチャージしてね", "5位！慣れたやり方がいちばんうまくいく日。新しいことは明日でOK", "ほどよくいい日。肩の力を抜いていこうね", "5位だよ。甘いおやつを用意しておくと◎", "安定の日。やることリストを3つにしぼると、全部終わらせられそう", "5位だよ！いい流れの日。気になってたことを1つ片づけるとスッキリ", "今日はていねいに過ごすといい日になるよ", "5位！にこにこでいこうね🧸", "特別なことをしなくても、いい日になるよ。好きな音楽で気分アップ", "5位だよ。小さなラッキーを探してみて", "今日もがんばるママを応援してるよ", "おやつの時間を楽しみにがんばろう🧸"], ["6位だよ。ふつうの日こそ小さな幸せを探そう", "6位！がんばりすぎず、マイペースでいこう", "真ん中くらいの日。のんびり楽しんでね", "6位だよ。おいしいものを食べると運気アップ", "おだやかな日。明日の持ち物を前の晩に準備しておくと◎", "6位！あったかい飲み物でほっとひと息ついてね", "まんなかの日だよ。自分のペースを守ってね", "6位だよ！落ち着いて過ごせる日。温かい飲み物でひと息ついてね", "今日はマイペースでいこう🧸", "6位！のんびりいこうね", "いつも通りのママで大丈夫だよ", "6位だよ。今日はあったかくしてね", "ちょっとひと休みしながらいこう", "帰ったらいっしょにゆっくりしよう🧸"], ["7位だよ。落ち着いて過ごせばいい日になるよ", "7位！あわてずゆっくりがコツだよ", "ふつうの日だよ。深呼吸してから動こうね", "7位だよ。予定は少しゆとりをもって組もう", "のんびりいこう。急がなくても大丈夫だよ", "7位！ひとつずつ片づければ十分だよ", "落ち着いた日。好きな香りで気分を整えてね", "7位だよ。おだやかにいこうね🧸", "今日は肩の力をぬいてね", "7位！あせらず、ゆっくりでいいよ", "深呼吸していこう〜", "7位だよ。無理しないのがいちばん", "ママのペースで大丈夫だよ", "今日はやさしい一日にしようね🧸"], ["8位だよ。今日は守りの日。無理しないでね", "8位！確認をていねいにすると安心だよ", "ちょっと慎重にいこう。そばで見守ってるよ", "8位だよ。早めの行動でトラブル知らず", "守りの日だよ。忘れ物チェックをしっかりね", "8位！今日は60点でも大合格だよ", "ゆっくりでいいよ。ていねいさが味方になるよ", "8位だよ。ゆっくりいこうね🧸", "今日はがんばりすぎないでね", "8位！小さなことを楽しもう", "あったかい飲み物でほっとしてね", "8位だよ。今日は早めに休もう", "ママはいつもがんばってるよ", "ファーちゃんがぎゅってしてあげる🧸"], ["9位だよ。疲れやすい日だから休憩を大事にね", "9位…でも大丈夫。ゆっくり進めばOKだよ", "今日は無理しない日。あったかい飲み物でひと息ついてね", "9位だよ。できたことを数えると元気が出るよ", "すこしお疲れの日。甘いものを用意しておこうね", "9位…がんばりすぎないのが今日のコツだよ", "休み休みでいこう。ちゃんと見てるからね", "9位だよ。今日はのんびりの日🧸", "9位！自分にやさしくしてね", "ちょっとつかれてない？休んでね", "9位だよ。好きなおやつでひと休み", "今日はていねいにいけば大丈夫", "あしたはきっといい日だよ", "ファーちゃんがそばにいるよ🧸"], ["10位だよ。うまくいかなくても自分を責めないでね", "10位…今日はのんびりモードでいこう", "低めの日だけど、明日はまた変わるよ。安心してね", "10位だよ。今日はやさしい言葉を自分にかけてあげて", "ちょっと元気が出にくい日。早めにおふとんへ", "10位…でも月は毎日動くよ。すぐ上がるからね", "今日は最低限でOK。よくがんばってるよ", "10位だよ。今日はゆるっといこう🧸", "10位！あせらなくて大丈夫", "今日は自分をいたわる日だよ", "10位だよ。早くおうちに帰ろうね", "あったかくして過ごしてね", "できたことだけ数えよう", "ママえらいよ〜🧸"], ["11位だよ。今日はがんばりすぎない日にしよう", "11位…ぎゅってしてあげるね🧸", "しずかに過ごせば大丈夫。早めに寝ようね", "11位だよ。お風呂でゆっくり心をほどいてね", "今日はおうち時間をたっぷりとろう", "11位…つらいときはひとりで抱えないでね", "しずかな日だよ。お気に入りの飲み物とブランケットでのんびり過ごそう", "11位だよ。今日はひと休みの日🧸", "11位！無理しないでいこうね", "今日はがんばらなくていいよ", "11位だよ。お気に入りのぬいぐるみやブランケットに囲まれてね", "明日になったら運はまた動くよ", "ゆっくり眠ってね", "ファーちゃんがなでなでしてあげる🧸"], ["12位だよ…でも月は毎日動くから、明日はきっと上がるよ", "12位の日は休む日。お風呂やお昼寝で、自分をいっぱいいたわってね", "今日は一緒にのんびりしよう🧸 明日はいい日になるよ", "12位だよ。今日を乗りきったら、あとは上がるだけ！", "いちばん下の日は、いちばん休んでいい日だよ", "12位…でもあなたの価値は順位じゃ決まらないよ", "今日はふわふわ毛布にくるまってね。そばにいるよ", "12位でも大丈夫！明日はぐんと上がるよ🧸", "12位だよ。今日は早く寝ちゃおう", "今日はファーちゃんとゴロゴロしよう", "12位！がんばらないのが今日の正解", "おいしいものを食べて元気出そうね", "ママはそのままで100点だよ💮", "ぎゅーってしてあげるね🧸"]];
const HONEY=[10,9,9,8,7,6,6,5,4,3,2,1];
const bearComment=(r,day)=>{const i=Math.max(0,Math.min(11,(r||1)-1));const n=Math.floor(new Date(day+"T00:00:00Z").getTime()/86400000);return FBEAR[i][n%14]}; // 順位×日の168種コメント(FBEAR)からその日の分を引く
const honeyHtml=r=>{const h=HONEY[Math.max(0,Math.min(11,(r||1)-1))],top=55-39*h/10;
  /* 🍯 はちみつのびん：はちみつ度ぶん溜まって表面がゆれる、10のときはふちからしずく（2026-11-30） */
  const jar=`<svg viewBox="0 0 46 58" aria-hidden="true"><defs><clipPath id="fHc"><path d="M9 16 Q5 18 5 25 L5 48 Q5 55 12 55 L34 55 Q41 55 41 48 L41 25 Q41 18 37 16 Z"/></clipPath><linearGradient id="fHg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd970"/><stop offset="1" stop-color="#d9800f"/></linearGradient></defs><g clip-path="url(#fHc)"><path class="hw" d="M-6 ${top} q6 -2.6 12 0 t12 0 t12 0 t12 0 t12 0 L54 60 L-6 60 Z" fill="url(#fHg)"/><rect x="9" y="22" width="3.2" height="26" rx="1.6" fill="#fff" fill-opacity=".45"/></g><path d="M9 16 Q5 18 5 25 L5 48 Q5 55 12 55 L34 55 Q41 55 41 48 L41 25 Q41 18 37 16 Z" fill="rgba(255,255,255,.18)" stroke="#e3c58c" stroke-width="1.6"/><rect x="8" y="6" width="30" height="10" rx="2.5" fill="#c99a5c"/><path d="M8 11 h30" stroke="#f4a7b9" stroke-width="3"/><circle cx="23" cy="11" r="2.3" fill="#ff8fab"/>${h>=10?`<path class="hd" d="M37 16 q1.6 3 0 5.2 q-1.6 -2.2 0 -5.2Z" fill="#f2a72a"/>`:""}</svg>`;
  return `<span class="fHoney">${jar}<div class="hT"><div class="hK">はちみつ度<em class="hN">${h}<small>/10</small></em></div><p>今日の運勢の高さを10段階であらわしたもの。順位が上ほど、はちみつがたっぷり</p></div></span>`};
// 最初の一言:[月のハウス12]×[総合★段階4(★5/★4/★3/★1-2)]×4 = 192
const FHEAD=[[["自分が主役になれる日", "あなたの魅力が全開の日", "運が味方してくれる日", "思いきりが吉と出る日"], ["自分らしさが光る日", "前向きな気持ちになれる日", "新しい自分に出会える日", "やる気が自然とわいてくる日"], ["自分のペースを大切にする日", "自分と向き合う日", "自分の気持ちに素直になる日", "いつもの自分で大丈夫な日"], ["自分をいたわってあげる日", "がんばらなくていい日", "自分を甘やかしていい日", "ひと息ついて整える日"]], [["金運と自信がアップする日", "いい物に出会える日", "うれしい臨時収入の予感の日", "お気に入りの景色に出会える日"], ["お金まわりがいい感じの日", "自分の価値を感じられる日", "必要な物をかしこく買える日", "五感が満たされる日"], ["お財布と相談する日", "持ち物を見直す日", "お金の使い方を考える日", "価値あるものを見きわめる日"], ["ムダづかいに気をつけたい日", "今あるものに感謝する日", "お財布を休ませたい日", "節約がちょうどいい日"]], [["言葉が幸運を運ぶ日", "うれしい連絡が届く日", "ひらめきが冴える日", "伝えたいことが届く日"], ["会話がはずむ日", "ちょっとしたお出かけが吉の日", "学びが楽しい日", "人と話すと元気が出る日"], ["言葉選びがカギの日", "連絡はていねいにする日", "メッセージを見直す日", "情報を整理する日"], ["聞き役にまわるといい日", "おしゃべりで気持ちを軽くする日", "言葉少なでいい日", "返信はゆっくりでいい日"]], [["おうちに幸せが集まる日", "家族や身近な人と笑い合える日", "心から安らげる日", "大切な人のあたたかさを感じる日"], ["おうち時間が充実する日", "心がほっと落ち着く日", "手料理がおいしくできる日", "思い出にふれて元気が出る日"], ["お部屋を整える日", "身近な人を大切にする日", "家のことを片づける日", "気持ちを落ち着ける日"], ["早めに帰って休みたい日", "おうちで心を充電する日", "ひとりでゆっくりしたい日", "甘えていい日"]], [["楽しいことがいっぱいの日", "ときめきがあふれる日", "おでかけも趣味も大当たりの日", "笑顔がはじける日"], ["遊び心が冴える日", "歌ったり笑ったりで輝ける日", "創作がはかどる日", "おしゃれが楽しい日"], ["ちょっと気分転換したい日", "小さな楽しみを見つける日", "ちょっとだけ遊び心を足す日", "気分を上げる工夫をする日"], ["無理に楽しもうとしなくていい日", "ぬいぐるみに癒される日", "楽しみは明日にとっておく日", "のんびりが一番の日"]], [["仕事も体調も絶好調の日", "段取りがばっちり決まる日", "何をやってもはかどる日", "効率がぐんと上がる日"], ["コツコツが実を結ぶ日", "調子を整えられる日", "生活リズムが整う日", "小さな改善がうまくいく日"], ["体のメンテナンスの日", "ていねいさが大事な日", "ペース配分を考える日", "健康を意識する日"], ["疲れをためないようにしたい日", "しっかり休んで整える日", "体をいたわってあげたい日", "早寝が吉の日"]], [["ご縁に恵まれる日", "大切な人と心が通じ合う日", "最高のパートナー運の日", "出会いが広がる日"], ["人とのつながりが楽しい日", "協力するとうまくいく日", "人に恵まれる日", "話し合いがまとまる日"], ["人との距離感を大切にする日", "相手の話をよく聞く日", "相手に合わせすぎない日", "ゆずり合いが大事な日"], ["人づきあいに疲れやすい日", "ひとりの時間も大切にする日", "人の言葉を気にしすぎない日", "自分の心を守る日"]], [["ここ一番の集中力が出る日", "信頼がぐっと深まる日", "深い絆が生まれる日", "奥に眠っていた力が目覚める日"], ["じっくり取り組むと成果が出る日", "本音で話せる日", "秘めた力が発揮できる日", "ひとつのことに集中できる日"], ["気持ちを切り替える日", "見直しや整理に向く日", "こだわりを手放す日", "大事なことを見きわめる日"], ["エネルギーを温存したい日", "心のデトックスの日", "深く考えすぎない日", "休んで回復する日"]], [["世界が広がる日", "新しい発見にワクワクする日", "チャンスが遠くからやってくる日", "夢がふくらむ日"], ["学びがはかどる日", "遠くの人とのご縁がある日", "新しい知識が身につく日", "前向きなアイデアが出る日"], ["視野を広げる準備の日", "計画を立てる日", "次の目標を考える日", "いつもと違う道を選ぶ日"], ["ゆっくり本でも読みたい日", "次の楽しみを考える日", "無理に動かなくていい日", "心の旅を楽しむ日"]], [["がんばりが評価される日", "目標に向かって大きく進める日", "実力を発揮できる日", "大きな一歩を踏み出せる日"], ["仕事で頼りにされる日", "目標が見えてくる日", "信頼がアップする日", "仕事がスムーズな日"], ["責任感が試される日", "優先順位を決める日", "コツコツ積み上げる日", "足もとを固める日"], ["プレッシャーを手放したい日", "完璧を目指さなくていい日", "肩の荷をおろしたい日", "今日は7割で合格の日"]], [["仲間に恵まれる日", "夢が近づく日", "応援してくれる人が増える日", "願いが形になり始める日"], ["友だちとの時間が楽しい日", "チームワークが光る日", "新しいつながりができる日", "みんなで盛り上がれる日"], ["人とのつながりを見直す日", "未来のことを考える日", "人間関係を整える日", "自分の理想を考える日"], ["マイペースでいたい日", "少し距離をおいて休む日", "ひとりの時間を大切にしたい日", "つながりを休む日"]], [["直感が冴えわたる日", "見えないところで運が育つ日", "守られている感じがする日", "夢にヒントがある日"], ["心が静かに整う日", "ひとりの時間が心地いい日", "やさしさがあふれる日", "ゆったり過ごせる日"], ["ひと休みする日", "心をリセットする日", "陰でコツコツする日", "心の声に耳をすます日"], ["ゆっくり眠るのが一番の日", "静かに充電する日", "何もしなくていい日", "心と体をゆるめる日"]]];
const tierOf=st=>st>=5?0:st>=4?1:st>=3?2:3;
function aspIdx(a,b){let d=Math.abs(((a-b)%360+360)%360);if(d>180)d=360-d;const A=[0,60,90,120,180];for(let i=0;i<5;i++)if(Math.abs(d-A[i])<=10)return i;return 5}

const PL_JP={sun:"太陽",moon:"月",mercury:"水星",venus:"金星",mars:"火星",jupiter:"木星",saturn:"土星"};
// 星座どうしの角度(ホールサイン)ごとの点数:[合,30°,60°,90°,120°,150°,180°]
const ASP={moon:[1.5,0,1,-1.5,2,-.5,-1],benef:[2,0,1,0,2,0,-.5],malef:[-1,0,.5,-2,1,-.5,-1.5],neut:[1,0,1,-.5,1,0,-.5]};
// 星座の中心(15°)と天体との実際の角度で、アスペクト(0/60/90/120/180°)の強さを連続的に計算(許容度orb内で正確なほど強い)
function asp(pl,s,tbl,orb){orb=orb||10;let d=Math.abs(((pl-(s*30+15))%360+360)%360);if(d>180)d=360-d;
  const A=[[0,tbl[0]],[60,tbl[2]],[90,tbl[3]],[120,tbl[4]],[180,tbl[6]]];let v=0;
  for(const [a,val] of A){const w=1-Math.abs(d-a)/orb;if(w>0)v+=val*w}return v}
function houseOf(pl,s){return (Math.floor(pl/30)-s+12)%12+1}
function scoreSign(L,s,retro){
  const moon=asp(L.moon,s,ASP.moon,14),ven=asp(L.venus,s,ASP.benef),jup=asp(L.jupiter,s,ASP.benef),mar=asp(L.mars,s,ASP.malef),sat=asp(L.saturn,s,ASP.malef),mer=asp(L.mercury,s,ASP.neut),sun=asp(L.sun,s,ASP.neut);
  const hM=houseOf(L.moon,s),hV=houseOf(L.venus,s),hJ=houseOf(L.jupiter,s);
  // 毎日の順位は伝統的な「デイリー運勢」と同じく月を中心に(月は約27日で12星座を1周するので、全星座に平等に順位が回る)。動きの遅い火星・木星・土星は順位に入れない
  const total=moon*3+sun*.5+mer*.3+ven*.5+.15*Math.cos((L.moon-(s*30+15))*Math.PI/180);
  // 夫婦運・仕事運・金運も月が中心(2026-12-04)。金星・火星・土星などの遅い星を重くすると、同じ星座が何週間も★4〜5に居座るので、遅い星は軽く足すだけにする
  const love=moon*2+ven*.8+mar*.2+([5,7].includes(hV)?.6:0)+([5,7].includes(hM)?1:0);
  const work=moon*2+(sun+mar+sat+mer)*.3+([10,6].includes(hM)?1:0)-(retro.mercury?.2:0);
  const money=moon*2+ven*.4+jup*.6+([2,8].includes(hJ)||[2,8].includes(hV)?.6:0)+(hM===2?1:0);
  return {total,love,work,money,hM,moon};
}
// その日のめぐり(日付と星座から毎日決まる値 -1〜1)。月の位置だけだと同じ順位が2〜3日続きやすいので、総合の点に少し足して順位を動かす。同じ日なら何度開いても同じ
const FLUCK=2;
function dayLuck(day,s){let h=2166136261;for(const c of day+"#"+s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return ((h>>>0)/4294967295)*2-1}
// 計算しただけの順位(その日のめぐり込み)。前の日・前々日との比較用
function rawOrder(day){const t=new Date(day+"T12:00:00+09:00").getTime();const L=ASTRO.lonAll(t);const retro={mercury:ASTRO.retro("mercury",t),venus:ASTRO.retro("venus",t),mars:ASTRO.retro("mars",t)};
  const all=SIGNS.map((_,i)=>scoreSign(L,i,retro));all.forEach((x,i)=>{x.total+=FLUCK*dayLuck(day,i);x.love+=FLUCK*dayLuck(day+'L',i);x.work+=FLUCK*dayLuck(day+'W',i);x.money+=FLUCK*dayLuck(day+'M',i)});
  return all.map((x,i)=>[x.total+x.moon*.01,i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
// 前の日と同じ順位になった星座は、3回に1回くらいの確率でとなりの順位と入れかえる(3日連続になるときは必ず入れかえる)。前の日と同じ順位が出る割合は約7%
const FSWAP=0.35;
function fixRepeat(o,day){const d=new Date(day+"T12:00:00+09:00");const dd=n=>{const x=new Date(d.getTime()-n*86400000);return new Date(x.getTime()+9*3600000).toISOString().slice(0,10)};
  const y1=rawOrder(dd(1)),y2=rawOrder(dd(2));o=o.slice();
  for(let p=0;p<12;p++){const s=o[p];if(y1.indexOf(s)===p&&(y2.indexOf(s)===p||(dayLuck(day+"swap",s)+1)/2<FSWAP)){const q=p<11?p+1:p-1;[o[p],o[q]]=[o[q],o[p]]}}
  return o}
const FCACHE={};
/* 🔭 占いの決め方 v2（2026-12-11の分から。本人：「ずっと仕事運がいい」「順位が合ってない気がする」）
   ・総合の順位：毎日取っている Zodiac Timeline の点数（fortune.json の zt）が高い順。同点のときだけ自分の星の計算で並べる。
     その日の点数がない日（取得前・取れなかった日）は、これまでどおりの計算（FLUCK・FSWAP）にする
   ・夫婦運・仕事運・金運：前は3つとも「月の角度」が中心で総合と一緒に上下していた →「月がどの部屋（ハウス）にいるか」で
     運ごとに得意な部屋を変え、それぞれの星（夫婦＝金星、仕事＝火星・太陽・水星・土星、金＝木星・金星）と合わせて別々に計算。
     同じ★が4日以上続かないようにする
   ・2026-12-10までの日は前の計算のまま（これまでの占いの記録が変わらないように） */
const FNEW="2026-12-11";
const fZt=day=>{const z=FORT&&FORT.zt&&FORT.zt[day];return z&&SIGNS.every(n=>typeof z[n]==="number")?z:null};
// 部屋（ハウス1〜12）ごとの得意・不得意
const FHS={love:[1,0,0,.5,2,-.5,2,-.5,0,-.5,1,-1],work:[1,.5,1,-1,-.5,2,0,-.5,.5,2,.5,-1],money:[.5,2,0,0,.5,-.5,0,1.5,0,.5,1.5,-1]};
const CATC={};
function catScores(day){if(CATC[day])return CATC[day];const t=new Date(day+"T12:00:00+09:00").getTime(),L=ASTRO.lonAll(t),rm=ASTRO.retro("mercury",t);
  return CATC[day]=SIGNS.map((_,s)=>{const hM=houseOf(L.moon,s),hV=houseOf(L.venus,s),hJ=houseOf(L.jupiter,s),
    ven=asp(L.venus,s,ASP.benef),jup=asp(L.jupiter,s,ASP.benef),mar=asp(L.mars,s,ASP.malef),sat=asp(L.saturn,s,ASP.malef),mer=asp(L.mercury,s,ASP.neut),sun=asp(L.sun,s,ASP.neut);
    return{love:FHS.love[hM-1]*1.5+ven*.6+([5,7].includes(hV)?.5:0)+.8*dayLuck(day+"L2",s),
      work:FHS.work[hM-1]*1.5+mar*.4+sun*.3+mer*.3+sat*.2-(rm?.3:0)+.8*dayLuck(day+"W2",s),
      money:FHS.money[hM-1]*1.5+jup*.5+ven*.3+([2,8,11].includes(hJ)?.5:0)+.8*dayLuck(day+"M2",s)}})}
function catRaw(day,s,k){const v=catScores(day).map(x=>x[k]);return stOfPos(v.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]).findIndex(x=>x[1]===s))}
const CSTC={};
function catStar(day,s,k,dep){const key=day+s+k;if(CSTC[key]!=null)return CSTC[key];const r=catRaw(day,s,k);dep=dep||0;if(dep>45)return r; /* 45日より前は見ない */
  const d0=new Date(day+"T12:00:00+09:00").getTime(),dd=n=>new Date(d0-n*864e5+9*3600e3).toISOString().slice(0,10);
  const p=[1,2,3].map(n=>catStar(dd(n),s,k,dep+1));
  return CSTC[key]=(p[0]===r&&p[1]===r&&p[2]===r)?(r>=3?r-1:r+1):r} /* 表示する★が3日続いたあと4日目も同じなら1つずらす */
function fRank(day){const s=Math.max(0,SIGNS.indexOf(S.sign)),zt=day>=FNEW?fZt(day):null,key=day+"|"+s+"|"+(zt?1:0);if(FCACHE[key])return FCACHE[key];
  const t=new Date(day+"T12:00:00+09:00").getTime();
  const L=ASTRO.lonAll(t);const retro={mercury:ASTRO.retro("mercury",t),venus:ASTRO.retro("venus",t),mars:ASTRO.retro("mars",t)};
  const all=SIGNS.map((_,i)=>scoreSign(L,i,retro));all.forEach((x,i)=>{x.total+=FLUCK*dayLuck(day,i);x.love+=FLUCK*dayLuck(day+'L',i);x.work+=FLUCK*dayLuck(day+'W',i);x.money+=FLUCK*dayLuck(day+'M',i)});
  const order=zt?all.map((x,i)=>[zt[SIGNS[i]],x.total+x.moon*.01,i]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]).map(x=>x[2])
    :fixRepeat(all.map((x,i)=>[x.total+x.moon*.01,i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),day);
  const rank=order.indexOf(s)+1;
  const st=day>=FNEW?{total:stOfPos(rank-1),love:catStar(day,s,"love"),work:catStar(day,s,"work"),money:catStar(day,s,"money")}
    :{total:starsByRank(all.map(x=>x.total),s),love:starsByRank(all.map(x=>x.love),s),work:starsByRank(all.map(x=>x.work),s),money:starsByRank(all.map(x=>x.money),s)}; /* 前の日は前のまま */
  return FCACHE[key]={L,retro,all,rank,s,st,zt:!!zt}}
function starsByRank(vals,s){const sorted=vals.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);const r=sorted.findIndex(x=>x[1]===s);return r<2?5:r<5?4:r<8?3:r<10?2:1}
/* ⭐ 星の数（2026-12-10 本人：「ずっと仕事運いい」「順位と合ってない気がする」→見直し）
   ・前は12星座中5つが★4以上（4割の日が★4〜5）で甘め。→★5は1位だけ、★4は2〜4位、★3は5〜8位、★2は9〜11位、★1は12位（★4以上は3割）
   ・総合の★は、表示している順位（前の日と同じにならない入れかえ後）から出す。前は入れかえ前の点数から出していて、順位と★がずれる日があった
   ・2026-12-11の分から（それより前の日は前の★のまま）。順位と運ごとの★の決め方は上の「占いの決め方 v2」 */
const RANK_ST=[5,4,4,4,3,3,3,3,2,2,2,1];
const stOfPos=r=>RANK_ST[Math.max(0,Math.min(11,r))];

let FORT=null;
async function loadFortuneData(){try{const r=await fetch("fortune.json",{cache:"no-store"});if(r.ok){FORT=await r.json();renderFortune()}}catch(e){}}
function star(n){return "★".repeat(n)+"<i>"+"★".repeat(5-n)+"</i>"}
let FOFF=0; // 0=きょう 1=きのう 2=おととい
document.querySelectorAll("#fDay button").forEach(b=>b.onclick=()=>{FOFF=+b.dataset.v;document.querySelectorAll("#fDay button").forEach(x=>x.classList.toggle("on",x===b));renderFortune()});
(()=>{const p=document.getElementById("fSignPanel"),b=document.getElementById("fSignBtn");if(!p||!b)return;
  p.innerHTML=SIGNS.map(x=>`<button type="button" data-sg="${x}">${x}</button>`).join("");
  const sync=()=>p.querySelectorAll("button").forEach(x=>{x.classList.toggle("on",(FV_SIGN||S.sign)===x.dataset.sg);x.classList.toggle("mine",S.sign===x.dataset.sg)});
  b.onclick=()=>{const open=p.style.display!=="none";p.style.display=open?"none":"";b.textContent=open?"他の星座も見る ▾":"とじる ▴";if(!open)sync()};
  p.addEventListener("click",e=>{const c=e.target.closest("[data-sg]");if(!c)return;FV_SIGN=c.dataset.sg===S.sign?null:c.dataset.sg;p.style.display="none";b.textContent="他の星座も見る ▾";renderFortune()})})();
function fBearSet(rank,day){const el=document.getElementById("fRankBear");if(el)el.src=rank<=6?"fortune-happy.webp":"fortune-cheer.webp";const cap=document.getElementById("fBearCap");if(cap)cap.innerHTML="「"+String(bearComment(rank,day)).replace(/\s*🧸\s*$/,"")+"」"} // 順位ファーちゃん(バンザイ/マグ)がコメントを喋る。占い師ファーちゃんは別枠で不変
// 🔮 タロット（大アルカナ22枚・正位置だけ）：その日の日付で1枚に決まるよ（1日1枚で固定）。絵は tarot/00.webp〜21.webp、まだないカードは絵文字で出すよ（2026-11-27）
/* 🃏 カードの裏面の絵（tarot/back.webp）があるときだけ使う。ないときはCSSの紺×金の裏面 */
{const bi=new Image();bi.onload=()=>document.body.classList.add("hasBack");bi.src="tarot/back.webp?v=1"}
const TAROT=[["愚者", "🎈"], ["魔術師", "🪄"], ["女教皇", "📖"], ["女帝", "🌸"], ["皇帝", "👑"], ["教皇", "🔔"], ["恋人", "💞"], ["戦車", "🏇"], ["力", "🦁"], ["隠者", "🏮"], ["運命の輪", "🎡"], ["正義", "⚖️"], ["吊るされた男", "🌀"], ["死神", "🦋"], ["節制", "🫖"], ["悪魔", "🍰"], ["塔", "⚡"], ["星", "⭐"], ["月", "🌙"], ["太陽", "☀️"], ["審判", "🎺"], ["世界", "🌍"]];
const TAROT_MEAN={"愚者": "崖のふちで空を見上げて、楽しそうに一歩ふみ出す旅人のカード。こわさより「やってみたい」が勝つ、ゼロからのスタートを表すよ", "魔術師": "テーブルの上に道具を全部そろえて、杖を天にかかげる魔術師のカード。必要なものはもう手の中にある、という始まりの合図だよ", "女教皇": "白と黒の柱のあいだで、静かに巻物を読む巫女のカード。にぎやかな答えより、自分の心の声やひらめきを大切にする日だよ", "女帝": "実りの麦畑で、ゆったり玉座に座る女王のカード。ゆたかさ・やさしさ・満たされる気持ちを表すよ", "皇帝": "石の玉座にどっしり座り、笏と金の球を持つ王さまのカード。ルールや計画をしっかり立てて、物ごとをまとめる力を表すよ", "教皇": "法衣を着た教皇が、ひざまずく弟子たちに教えを伝えるカード。信頼できる人のアドバイスや、昔からの決まりごとがヒントになるよ", "恋人": "天使に見守られて、向かい合う2人のカード。心が通じ合うことと、「自分はどうしたいか」をえらぶことを表すよ", "戦車": "星の天蓋の戦車に乗り、白と黒のスフィンクスをまとめて進むカード。気持ちをひとつにして、まっすぐ前へ進む勢いを表すよ", "力": "花の冠をつけた人が、ライオンをやさしくなでるカード。力ずくじゃなく、やさしさとがまん強さで向き合う強さを表すよ", "隠者": "雪の山の上で、星のランタンを持ってひとり静かに立つ人のカード。立ち止まって、自分の道を照らし直す時間を表すよ", "運命の輪": "空にうかぶ大きな輪が、くるっと回るカード。めぐりあわせやタイミング、流れが変わる瞬間を表すよ", "正義": "剣と天秤を持って、まっすぐ前を見る裁判官のカード。バランス・公平さ・きちんとした判断を表すよ", "吊るされた男": "木にさかさまにぶら下がって、のんびり世界を見ているカード。立ち止まったり、見方を変えたりすることで気づける大切なことを表すよ", "死神": "白い馬に乗った騎士と、のぼる朝日が描かれたカード。こわい意味じゃなくて、ひとつの区切りと新しいスタートを表すよ", "節制": "天使が2つの杯のあいだで、水をやさしく移しかえるカード。ほどよさ・調和・心と体のバランスを表すよ", "悪魔": "角とコウモリの羽の悪魔と、ゆるい鎖でつながれた2人のカード。「やめられない誘惑」を表すけど、鎖はいつでも外せるくらいゆるいよ", "塔": "雷が落ちて、塔のてっぺんの冠が飛んでいくカード。予想外のできごとで今までの形が変わることを表すけど、新しくやり直すチャンスでもあるよ", "星": "夜空の大きな星の下で、池と地面に水を注ぐカード。希望・いやし・ねがいごとが少しずつかなっていくことを表すよ", "月": "夜空の月の下に、2本の塔と小道、犬と狼が描かれたカード。はっきり見えない不安や、ゆれる気持ちを表すよ", "太陽": "大きな笑顔の太陽の下で、子どもが白い馬に乗るカード。明るさ・元気・成功、まっすぐなよろこびを表すよ", "審判": "天使のラッパの音で、みんなが目覚めて空を見上げるカード。うれしい知らせや、前にがんばったことが報われることを表すよ", "世界": "月桂樹のリースの中で、しあわせそうに踊るカード。ひとつのことが完成して、満たされた気持ちになることを表すよ"};
// [キーワード, メッセージ, 夫婦運, 仕事運, 金運, 人間関係, 体調, 今日のアドバイス]：キーワード以外は各4パターン。同じカード・同じ向きでも日によって文が変わる（2026-11-27）
/* 正位置・逆位置それぞれの解釈（2026-11-30）：意味→向き合いかた→どうなるか。一般的なタロット（ライダー版）の意味にそった、うちのオリジナルの文 */
const TAROT_POS={"愚者":["型にとらわれず、新しい一歩をふみ出すとき。準備が完ぺきじゃなくても、わくわくする気持ちを信じて動いてみて。思いがけない出会いや発見が待ってるよ","自由な気持ちが空回りして、無計画やうっかりにつながりやすいとき。動く前にひと呼吸おいて、足もとを確かめてみて。ちょっとの準備で、楽しい冒険に変わるよ"],"魔術師":["必要な道具や力が、もう手の中にそろっているとき。思いついたことを形にする第一歩をふみ出してみて。自分の力で流れを作っていけるよ","やる気はあるのに準備や自信が足りず、空回りしやすいとき。いきなり大きく動かず、できることをひとつずつ整えてみて。足場ができれば、ちゃんと力を出せるよ"],"女教皇":["静かな直感や心の声がさえているとき。人の意見より、自分が感じたことを大切にしてみて。落ちついて考えるほど、正しい答えが見えてくるよ","考えすぎて、気持ちをひとりでかかえこみやすいとき。頭の中だけでぐるぐるせず、信頼できる人に少し話してみて。言葉にすると、心がふっと軽くなるよ"],"女帝":["愛情やゆたかさに満たされて、まわりにもやさしさを分けられるとき。心地よい時間やあったかい食事を大切にしてみて。満たされた気持ちが、ふたりの関係もあたためてくれるよ","心地よさに流されて、甘えすぎやだらけすぎになりやすいとき。やさしくするのと、ゆるみすぎるのはちがうよ。休む時間とやる時間を分けると、気持ちよく過ごせるよ"],"皇帝":["しっかり計画を立てて、まわりをまとめていけるとき。責任をもって決めたことは、自信をもって進めてみて。安定した結果につながるよ","がんばりすぎて、がんこになったり、ひとりで背負いこんだりしやすいとき。全部を自分で決めようとせず、人の意見や助けも受け取ってみて。肩の力がぬけると、うまく回りはじめるよ"],"教皇":["信頼できる人の助言や、昔からのやり方に助けられるとき。迷ったら、経験のある人に相談してみて。あたたかいアドバイスが道しるべになるよ","決まりや「こうあるべき」にしばられて、かたくなりやすいとき。ルールは守りつつ、自分の気持ちに合うやり方も考えてみて。少しやわらかくなると、心が楽になるよ"],"恋人":["心がかよい合い、大切なものを自分でえらべるとき。迷ったら、自分の気持ちに正直なほうをえらんでみて。ふたりの絆も深まりそうだよ","迷いや、ちょっとしたすれちがいが起きやすいとき。決めきれないときは、無理に答えを出さなくて大丈夫。気持ちを言葉にして伝えると、すれちがいはほどけていくよ"],"戦車":["やる気と勢いがあって、目標に向かってまっすぐ進めるとき。迷わず前に出てみて。動いたぶんだけ、ちゃんと結果がついてくるよ","気持ちが先走って、あせりや暴走につながりやすいとき。スピードを少し落として、向かう方向が合っているか確かめてみて。落ちついて進めば、ちゃんとゴールに着けるよ"],"力":["力ずくではなく、やさしさや思いやりで物事を動かせるとき。むずかしい場面ほど、深呼吸してやわらかく向き合ってみて。しなやかな強さが、まわりの心も動かすよ","がまんしすぎたり、自信がゆらいだりしやすいとき。無理におさえこまず、しんどい気持ちを認めてあげて。自分を大切にすると、本当の強さが戻ってくるよ"],"隠者":["ひとりの時間に、自分の心を見つめなおせるとき。にぎやかさから少しはなれて、静かに考える時間を作ってみて。本当に大事なことが見えてくるよ","ひとりにこもりすぎて、さみしさを感じやすいとき。考えるのはひと区切りにして、身近な人と話してみて。あたたかい言葉が、心のランプをともしてくれるよ"],"運命の輪":["流れが変わり、チャンスがめぐってくるとき。いつもとちがう誘いや変化に、気軽にのってみて。いい波が、思いがけない場所へ運んでくれるよ","タイミングがずれて、思いどおりに進みにくいとき。無理に流れを変えようとせず、今は準備の時間と考えてみて。波はまためぐってくるから大丈夫"],"正義":["バランスよく、公平に物事を判断できるとき。気持ちだけで決めず、事実をきちんと見てえらんでみて。誠実な行動が、正しい結果につながるよ","気持ちがかたよったり、不公平だと感じたりしやすいとき。決める前に、相手の立場からも見てみて。冷静になると、ちょうどいい落としどころが見つかるよ"],"吊るされた男":["思うように動けなくても、見方を変えると新しい発見があるとき。今は無理に進まず、逆さまから眺めるつもりで考えてみて。待つ時間が、次のひらめきを育ててくれるよ","意味のないがまんや、足ぶみが続きやすいとき。ただ耐えるだけになっていないか、ふり返ってみて。手放していいものに気づくと、また動き出せるよ"],"死神":["ひとつの区切りがついて、新しく生まれかわるとき。終わることをこわがらず、古いものを手放してみて。空いたところに、新しい流れが入ってくるよ","変わりたいのに手放せず、切りかえにくいとき。いきなり全部じゃなくていいから、小さなことをひとつ終わらせてみて。少しずつ前に進めるよ"],"節制":["心と体のバランスがとれて、ほどよく調和するとき。がんばりすぎず、なまけすぎず、ちょうどいいペースを大切にしてみて。おだやかな毎日が、いい流れを作るよ","生活のリズムやバランスがくずれやすいとき。食べる・寝る・休むを、ひとつずつ整えてみて。土台が戻ると、気持ちも落ちつくよ"],"悪魔":["やめたいのにやめられない誘惑や、ずるずる続くくせに引っぱられやすいとき。「つい」に気づいたら、ほどほどで止めてみて。鎖はゆるいから、自分の手でいつでも外せるよ","やめられなかったことや、しばられていたものから抜け出せるとき。手放したかったことを、ひとつだけやめてみて。心がぐっと自由になって、いい方向に向かっていくよ"],"塔":["予定外のできごとで、急に流れが変わりやすいとき。あわてず、変化をリセットのチャンスと受けとめてみて。くずれた後には、もっと自分に合う形が作れるよ","大きな変化は起きなくても、じわじわした変化や不安が残りやすいとき。気になっていることを先のばしにせず、小さく手を打ってみて。早めの備えが安心につながるよ"],"星":["希望やねがいが、少しずつ形になっていくとき。かなえたいことを思いうかべて、素直な気持ちで過ごしてみて。夜空の星みたいに、未来をそっと照らしてくれるよ","自信が持てず、ねがいをあきらめそうになりやすいとき。大きな目標より、できたことを数えてみて。小さな光でも、ちゃんと希望は消えていないよ"],"月":["先が見えず、気持ちがゆらいでもやもやしやすいとき。不安なときは無理に決めず、ゆっくり休んで様子を見てみて。時間がたつと、見えなかったものがはっきりしてくるよ","もやもやが晴れて、物事がはっきり見えてくるとき。気になっていたことを、確かめたり話したりしてみて。誤解がとけて、すっきりした気持ちになれるよ"],"太陽":["元気いっぱいで、明るいエネルギーに満ちたとき。やりたいことに、まっすぐ取り組んでみて。あなたの笑顔が、まわりも明るくして成功を引きよせるよ","元気が空回りしたり、ちょっと疲れが出たりしやすいとき。がんばりすぎず、少しペースを落としてみて。太陽も雲にかくれる日があるよ。休めばまた輝けるよ"],"審判":["止まっていたことが動き出したり、うれしい知らせが届いたりするとき。前にあきらめたことに、もう一度向き合ってみて。新しいチャンスとして返ってくるよ","チャンスを見のがしたり、過去の思い出にしばられたりしやすいとき。昔のことは昔のこととして、今の自分に目を向けてみて。前を向けば、次のチャンスに気づけるよ"],"世界":["ひとつのことが完成して、しあわせに満たされるとき。ここまでがんばってきた自分を、しっかりほめてあげて。満ち足りた気持ちが、次のステージへの扉を開くよ","ゴールまであと一歩なのに、やり残しが気になりやすいとき。最後の仕上げを、ていねいにやってみて。あとひと押しで、ちゃんと完成にたどり着けるよ"]};
const TAROT_UP={"愚者":["自由・はじまり",["思いきって一歩ふみ出していい日。完ぺきじゃなくても、まずやってみると楽しい流れに乗れるよ","新しいことにチャレンジしたくなる日。小さな「やってみたい」を大切にね","心が軽くなる日。いつもとちがうことをすると気分が上がるよ","わくわくする気持ちがいちばんのお守りになる日"],["ふたりで「行ったことのない場所」の話をすると盛り上がるよ","ふたりで新しいことを1つ試すと、笑いがふえるよ","思いつきのお出かけ計画が、いい思い出になりそう","いつもとちがう呼び方や話題で、新鮮な気持ちに"],["いつものやり方にこだわらず、新しい方法を試すと発見がありそう","初めての仕事も、楽しんでやればうまくいく日","肩の力を抜くと、いいアイデアが浮かぶよ","新しいやり方を試すのに向いてる日。メモを残しておこう"],["お金を使う前に、本当に必要か一度考えるとうまくいくよ","お財布の中を整理すると、気持ちも軽くなるよ","使う前に「これは必要？」とひと呼吸おくと安心","ポイントやクーポンの期限をチェックしておこう"],["初めて話す人とも、自然に打ちとけられそう","初対面の人とも、自然に笑顔で話せそう","自分から「おはよう」を言うと、空気がやわらかくなるよ","気取らないひと言が、まわりをなごませる日"],["体が軽く感じる日。散歩やストレッチで気分転換を","軽い運動が気持ちいい日。ひと駅歩いてみるのも◎","体を動かすと気分もすっきりするよ","深呼吸してから一日をはじめると調子がいいよ"],["今日は「はじめて」に運が向いている日。いつもとちがう道をひとつだけ寄り道してみてね。小さな発見が、一日を楽しくしてくれるよ","完ぺきに準備できるまで待たなくて大丈夫な日。気になっていたことを、まず5分だけさわってみよう。動いてみると、次にやることが自然に見えてくるよ","迷ったときは、楽しそうなほうをえらんでいい日。理由はあとからついてくるよ。軽い気持ちでえらんだことが、思わぬいい流れにつながりそう","心が軽くなる日だから、新しいことに手をのばしてみて。新しいお茶の種類や、初めての道でもいいよ。「やってみた」の数だけ、今日が特別になるよ"]],"魔術師":["ひらめき・スタート",["アイデアが形になりやすい日。思いついたことは、メモしたり誰かに話したりしてみてね","自分の力を発揮できる日。思いきって手をあげてみて","アイデアがどんどんわいてくる日。メモの準備を","やると決めたことが、するする進む日"],["「こうしたいな」をはっきり言葉にすると、ちゃんと伝わるよ","気持ちを言葉にすると、ちゃんと伝わる日","ふたりでやりたいことを話すと、計画がまとまるよ","相手がよろこぶひと言を思いつきそう"],["段取りが冴える日。後輩への説明もわかりやすく伝わりそう","説明やプレゼンがうまくいく日","新しい仕事をまかされても、いいスタートが切れるよ","段取り上手になれる日。リストを作ると一気に進むよ"],["お金の管理を見直すと、うまいやりくりを思いつきそう","家計のやりくりに、いいアイデアが浮かびそう","固定費を見直すと、うれしい発見がありそう","お金のメモをつけるとうまくまわる日"],["話し上手になれる日。自分から声をかけると◎","会話がはずむ日。話しかけるとご縁が広がるよ","あなたの説明で、まわりが助かりそう","はじめての人ともすぐ打ちとけられるよ"],["やる気はじゅうぶん。張りきりすぎて疲れないようにね","エネルギーいっぱい。朝のストレッチで調子アップ","集中できる日。でも目の休けいも忘れずに","元気な日こそ、水分補給をこまめにね"],["アイデアが形になりやすい日。やりたいことを1行だけメモに書いて、今日のうちに最初の一歩をふみ出してみて。小さな一歩でも、ちゃんと前に進むよ","必要なものは、もう手の中にそろっている日。「できる」と声に出してから始めてみよう。言葉にすると、本当に体が動きだすよ","新しく何かをそろえるより、手もとにある物で工夫してみると楽しい日。あるもので作ったアイデアほど、自分らしいものになるよ","思いついたことは、5分だけでも手をつけてみて。始めるのがいちばんむずかしいけど、今日はその最初の壁が低い日だよ"]],"女教皇":["直感・おちつき",["静かに考えると答えが見える日。迷ったら、自分の気持ちにそっと聞いてみて","直感がさえる日。ふと思ったことを大切にね","静かに考えると、答えが見えてくる日","心の声に耳をすませると、迷いが晴れるよ"],["言葉が少なくても、そばにいるだけで気持ちが通じ合うよ","静かな時間をいっしょに過ごすと、心が近づくよ","相手の気持ちをそっと察してあげられる日","ゆっくりお茶を飲みながら話すと、いい時間になりそう"],["確認や見直しに向いてる日。急がず、丁寧にチェックしよう","細かいところに気づける日。チェック役にぴったり","資料を読みこむとミスが防げるよ","落ちついた対応がまわりから信頼される日"],["衝動買いはひと晩おいてから決めると安心","家計簿をつけると、お金の流れが見えてくるよ","買う前にひと晩考えると正解がわかる日","大きなお金の判断は、じっくり調べてからね"],["聞き役にまわると、まわりから信頼されるよ","聞き上手になれる日。相談されたらそっと聞いてあげて","言葉が少なくても気持ちが通じる日","秘密は守ると、信頼がぐっと深まるよ"],["静かな時間で心が回復する日。ぬるめのお風呂がおすすめ","心が疲れやすいかも。静かな時間を作ってね","ぬるめのお風呂でゆっくりリセット","夜はあかりを少し落として、早めに休もう"],["心の声がよく聞こえる日。寝る前の5分だけ、スマホを置いてぼーっとする時間を作ってみて。静かな時間に、答えがふっと浮かんでくるよ","今日は「話すより聞く」を意識してみよう。まわりの人の言葉の中に、あなたが探していたヒントがかくれていそうだよ","なんとなく気になることがあったら、ノートに書いておいてね。今日の直感は当たりやすいよ。あとで見返すと、意味がわかるかも","にぎやかな答えより、静かな気づきが大切な日。5分だけ目を閉じて、深呼吸してみて。心がすっと落ちついて、迷いが晴れていくよ"]],"女帝":["やさしさ・ゆたかさ",["心にゆとりが生まれる日。あったかい飲み物やのんびり時間で、自分をたっぷり甘やかしてね","心がゆったり満たされる日。まわりにもやさしくなれるよ","ほっこりした気持ちで過ごせる日","あたたかい雰囲気に、人が集まってくる日"],["おいしいごはんをいっしょに食べると、心がほっこりするよ","いっしょにごはんを食べると、心がほぐれるよ","相手をいたわるひと言が、ふたりをあたためる日","のんびり過ごす時間が、いちばんのしあわせに"],["人を気づかう余裕がある日。まわりの人に頼りにされそう","まわりをサポートすると、仕事がスムーズに","やさしい声かけで、チームの雰囲気がよくなるよ","後輩の成長を見守ってあげられる日"],["お金をかけなくても満たされる日。お茶とお気に入りの毛布でほっこり","今あるものに満足できる日。お金のかからない楽しみを","冷蔵庫の中のもので、おいしいごはんが作れそう","家にあるものを大切に使うと運がめぐるよ"],["やさしい雰囲気で、まわりの人が集まってくる日","思いやりが伝わって、まわりと仲よくなれる日","ありがとうがたくさん集まりそう","やさしさのおすそわけで、関係があたたまるよ"],["食事をしっかりとると元気が出るよ","栄養のあるごはんで、体が元気になる日","あったかくして過ごすと調子がいいよ","ゆっくり休むほど、元気が戻ってくるよ"],["心にゆとりが生まれる日。あったかい飲み物とお気に入りの毛布で、のんびりする時間を作ってね。満たされた気持ちが、まわりにもやさしさを広げるよ","今あるものを、ゆっくり味わいたい日。いつもの飲み物も、ていねいに入れるだけで特別な時間になるよ。心のうるおいを大切にね","お花や緑を見ると、心がふんわりうるおう日。窓の外の木や道ばたの花に、少しだけ目を向けてみて。それだけで気持ちがやわらぐよ","やさしい気持ちが伝わりやすい日。まわりの人に「ありがとう」をひと言伝えてみて。あなたのひと言で、まわりがあたたかくなるよ"]],"皇帝":["しっかり・まとめ役",["頼りにされる日。段取りよく動けば、まわりもスムーズに進むよ","しっかり者のあなたが輝く日。決めたことは最後までやりとげよう","計画どおりに進めると、気持ちよく一日を終えられるよ","まわりから頼りにされる日。どっしり構えて大丈夫"],["頼れるところを見せると、ふたりの安心感がアップ","ふたりの予定を先にきめておくと、安心して過ごせるよ","ふたりの予定をまとめて決めると、すっきりする日","家のことをきちんと整えると、居心地がよくなるよ"],["リーダー役がまわってきやすい日。迷ったら全体を見て判断を","まとめ役がまわってきそう。全体を見て判断して","スケジュール管理がばっちりできる日","ルールを守った丁寧な仕事が評価されるよ"],["予算を決めて使うと、ちゃんと残せる日","予算を決めておくと、お金がちゃんと残る日","長い目で見たお金の計画を立てるのにいい日","固定費の見直しで、安心がふえるよ"],["きちんとした態度が、まわりの安心につながるよ","きちんとした態度が、信頼につながる日","困っている人に手を貸すと、感謝されそう","はっきり意見を言うと、話がまとまるよ"],["姿勢を正すと気持ちもシャキッとするよ","姿勢を正すと、気持ちもシャキッとするよ","生活リズムを整えると、体が楽になる日","朝ごはんをしっかり食べると調子がいいよ"],["段取り上手になれる日。今週の予定を見直して、ゆずれない時間を先に決めておこう。土台が決まると、一週間がぐっと楽になるよ","計画を立てるのに向いている日。今週やることをノートに書き出してみて。頭の中が整理されて、どっしり構えていられるよ","決めたことをやりとげる力が強い日。今日は「これをやる」を1つ決めて、最後まできちんと終わらせよう。小さな達成が自信になるよ","時間を決めて動くと、一日がうまくまわる日。「何時までにこれ」と区切ってみてね。メリハリがついて、終わったあとの時間も楽しめるよ"]],"教皇":["アドバイス・信頼",["人に教えたり、教わったりがうまくいく日。後輩へのひと言が力になるよ","信頼できる人の言葉がヒントになる日","昔からのやり方が、今日はうまくいくよ","人に教えたり教わったりすると、学びが深まるよ"],["「ありがとう」をきちんと言葉にすると、絆が深まるよ","「ありがとう」をちゃんと伝えると、絆が深まる日","ふたりの約束ごとを確認すると、安心できるよ","おだやかに話し合うと、いい答えが出るよ"],["教える・教わるがうまくいく日。トレーナー役もばっちり","教える役がまわってきそう。トレーナーの腕の見せどころ","先輩のアドバイスで仕事がはかどる日","マニュアルを見直すと、ミスが防げるよ"],["お金のことは、くわしい人に聞くと失敗しないよ","お金のことは、詳しい人や公式の情報で確認しよう","ルールどおりの手続きをすると安心な日","保険や契約の内容を見直すのにいい日"],["目上の人や先輩との関係がスムーズな日","目上の人との関係がスムーズな日","相談にのると、信頼がぐっと深まるよ","礼儀正しいふるまいが好印象につながるよ"],["生活リズムを整えると、体も心も楽になるよ","いつもの時間に寝起きすると、体がすっきりするよ","決まった時間に寝起きすると調子がいいよ","いつものストレッチを続けると効果が出そう"],["人の言葉がヒントになる日。迷っていることがあったら、信頼している人にひと言相談してみて。ひとりで考えるより、ずっと早く答えが見えるよ","教える・教わるがうまくいく日。あなたの経験を、後輩やまわりの人に伝えてみてね。伝えることで、自分の理解も深まるよ","お世話になった人に、お礼のメッセージを送ってみて。ひと言でも、気持ちはちゃんと届くよ。つながりが、もっとあたたかくなる日","迷ったら基本に立ち返ってみて。昔から続いているやり方には、ちゃんと理由があるよ。今日は「いつものやり方」が助けてくれる日"]],"恋人":["えらぶ・心がかよう",["自分の気持ちを素直にえらんでいい日。ふたりの時間もあったかくなりそう","気持ちが通じ合う日。素直な言葉がいちばん届くよ","大切なことを、自分の気持ちでえらべる日","まわりとの調和がとれて、心地よく過ごせる日"],["ふたりの時間がいつも以上にあたたかく感じられる日","手をつないでお散歩すると、心が近づくよ","ふたりの好きなものの話で、盛りあがりそう","いつもより素直に「好き」が言える日"],["チームワークが光る日。息の合う人と組むとはかどるよ","息の合う人と組むと、仕事がぐんと進むよ","チームの意見がまとまりやすい日","えらぶ場面では、わくわくするほうが正解になりそう"],["本当にほしい物かどうか、えらんでから買おう","本当に必要な物かどうか、えらんでから決めよう","ふたりで家計の話をすると、意見がまとまる日","使うかどうか迷ったら、使わないほうをえらんでみて"],["気の合う人との会話で元気をもらえる日","気の合う人とのおしゃべりで元気をもらえる日","相手のいいところを見つけて伝えてみて","会話のテンポがぴったり合う日"],["楽しいことをすると、疲れも吹きとぶよ","お風呂やお散歩で心が満たされると、体も元気に","笑う回数がふえるほど、調子がよくなる日","リラックスできる香りで、ほっとひと息"],["えらぶ場面で、心が正しい答えを知っている日。AかBかで迷ったら、わくわくするほうをえらんでみて。自分で決めたことは、きっと楽しくなるよ","心が通じ合いやすい日。大切な人に、ひと言メッセージを送ってみて。短い言葉でも、気持ちはちゃんと伝わるよ","相手の話に「わかる」と返すと、ぐっと距離が近づく日。今日は聞き上手を意識してみて。会話があたたかい時間になるよ","自分の「好き」を大切にしていい日。素直な気持ちでえらんだものが、今日のあなたにいちばん合っているよ"]],"戦車":["前進・やる気",["スピードに乗れる日。やると決めたことは、今日のうちに進めちゃおう","勢いに乗れる日。やると決めたら、まっすぐ進もう","目標に向かってぐんぐん進める日","行動力がアップ。後回しにしていたことも片づくよ"],["いっしょに出かける計画を立てると、話がどんどん進むよ","いっしょに出かける計画が、どんどん決まる日","ふたりで同じ目標を持つと、きずなが深まるよ","ちょっとした遠出がいい思い出になりそう"],["スピード勝負に強い日。テキパキ動くと一気に進むよ","目の前の仕事を、ひとつずつスピーディーに片づけよう","むずかしい仕事も、前向きに取り組めばうまくいく","リーダーシップを発揮できる日"],["目標のための貯金を始めるのにいい日","毎月少しずつためる習慣が身につく日","やりくりの目標を決めると、続けやすいよ","ムダな出費をきっぱりやめられる日"],["テキパキした姿が、まわりのお手本になりそう","前向きな姿が、まわりのやる気に火をつけるよ","テキパキした動きがお手本になりそう","引っぱる役をまかされても大丈夫"],["よく動ける日。でも急ぎすぎてのけがに注意","足どりが軽い日。階段を使ってみるのも◎","体を動かすとストレス発散になるよ","元気な日こそ、こまめに水分補給を"],["勢いに乗れる日。後回しにしていたことを、ひとつだけ片づけてしまおう。終わったあとのすっきり感が、次のやる気を連れてきてくれるよ","気持ちがまっすぐ前を向いている日。今日いちばんやりたいことから手をつけてみて。気が乗ることから始めると、一日がぐんぐん進むよ","目標に向かう力が強い日。今日の目標を1つだけ決めて、まっすぐ進もう。寄り道しないほうが、ずっと早くたどりつけるよ","「よし、行こう」と声に出してスタートしてみて。言葉にすると、体も気持ちもシャキッと動きだすよ。今日は行動した人が勝つ日"]],"力":["やさしい強さ",["落ちついて向き合えば、むずかしいこともうまくいく日。あせらず、にこっといこう","やさしい強さで、むずかしいこともうまくいく日","落ちついて向き合えば、大丈夫","にこっと笑えば、まわりもやわらかくなる日"],["やさしいひと言が、相手の心をふわっとほどくよ","相手のがんばりを認めてあげると、ふたりの心がほっとするよ","相手の気持ちを受けとめてあげられる日","おおらかな気持ちで、ふたりの時間を楽しめるよ"],["大変な場面も、落ちついて対応すれば信頼アップ","根気のいる作業も、最後までやりとげられる日","クレームやトラブルもやさしく対応できる日","ねばり強さが結果につながるよ"],["ほしい物をぐっとがまんできたら、あとでいいことが","ほしい物をがまんできたら、あとでいいことが","コツコツ続けてきたやりくりが実を結ぶ日","お金の誘惑にも、落ちついて向き合えるよ"],["苦手な人にも、おだやかに接するとうまくいくよ","けんかになりそうな場面も、笑顔でまるくおさめられそう","人の気持ちをくみとってあげられる日","やさしさがまわりに伝わって、仲よくなれるよ"],["体力がある日。でも無理はほどほどにね","背すじをのばすと、気持ちまでしゃんとするよ","ストレッチで体をのばすと気持ちいいよ","よく眠れそうな日。ゆっくり休もう"],["やさしい強さが出せる日。イラッとしたら、まず深呼吸を3回してみて。にこっと返せたら、それが今日のいちばんの勝ちだよ","力ずくより、やさしさで向き合うとうまくいく日。むずかしい相手にも、笑顔で返すことを意識してみてね。空気がふわっと変わるよ","がんばっている自分を認めてあげたい日。今日できたことを、自分でほめてあげて。小さなことでも、ちゃんとすごいことだよ","ねばり強さが光る日。すぐに結果が出なくても、あせらず続けてみて。コツコツ積み重ねたことが、ちゃんと力になっているよ"]],"隠者":["ひとり時間・見なおし",["自分のペースを大切にしたい日。ひとりでほっとする時間を作ってね","静かな時間に、ほんとうの気持ちが見えてくる日","ひとりの時間で、気持ちが整うよ","静かに考えると、大事なことに気づける日"],["それぞれの時間を大切にすると、会ったときにもっと楽しいよ","おたがいのひとり時間を、気持ちよく見守ろう","静かにそばにいるだけで安心できる日","ゆっくり話を聞く時間をつくってみて"],["ひとりで集中する作業がはかどる日。資料づくりに向いてるよ","人の少ない時間に集中すると、仕事がはかどるよ","資料づくりや見直しに向いてるよ","じっくり考えた案が、あとで役立ちそう"],["家計簿や明細をゆっくり見直すのにいい日","使ったお金をふりかえると、ムダが見つかる日","お金の使いかたを振り返ると、ムダが見つかるよ","今日は財布のひもを固くしておこう"],["にぎやかな場所より、少人数でのんびりが◎","少人数でのんびり話すのが心地いい日","深い話ができる相手と過ごすといいよ","人づきあいは、ほどよい距離感で"],["早めに寝て、ひとりの時間でゆっくり回復を","早めに寝て、ゆっくり回復しよう","静かな部屋で、目を閉じてひと休み","ゆっくりお風呂で、体の疲れをとろう"],["ひとりの時間で心が整う日。少しだけ、ひとりでのんびりできる時間を予定に入れてみて。静かな時間が、自分の気持ちを教えてくれるよ","立ち止まって、自分の道を見直すのにいい日。スマホを置いて、ぼんやりする時間を作ってみよう。大切なことがふっと見えてくるよ","今の自分にとって大切なことを、1つだけ書いてみて。書くことで、心の中のランタンに明かりがともるよ","にぎやかな場所より、静かな場所が心地いい日。ひとりでゆっくりお茶を飲む時間が、いちばんの回復になるよ"]],"運命の輪":["流れが変わる",["いい流れがめぐってくる日。ちょっとしたラッキーを見のがさないでね","流れに乗ってみると、いい方向に転がっていく日","タイミングがぴったり合う日","思わぬ展開が、いい方向に転がりそう"],["偶然の出来事が、ふたりの楽しい話題になりそう","思いがけない出来事を、ふたりで楽しめる日","ふたりのタイミングがぴったり合う日","思いがけないうれしいことがありそう"],["思わぬチャンスや追い風がきやすい日。手をあげてみて","タイミングよく話が進む日。今のうちに提案を","流れに乗ると、仕事がスムーズに進むよ","チャンスがきたら、ためらわずに手をあげて"],["思わぬところでお得なことがありそう","いつも使っているお店で、うれしい割引がありそう","ポイントや割引に気づけるラッキーな日","忘れていた払い戻しがあるかも"],["偶然の再会や、新しい出会いがありそう","人のつながりが、いいご縁を運んできそう","ご縁がつながりやすい日","思わぬ人から連絡がきそう"],["体調の波が上向きに。季節の変わり目は服装で調整を","体のリズムが整ってきて、調子が上がる日","調子が戻ってくる日","いいリズムで過ごせる日"],["いい流れがめぐってくる日。いつもとちがう電車やルートを使ってみて。ちょっとした変化が、ちいさなラッキーを運んでくれそうだよ","タイミングが味方してくれる日。気になっていたことがあれば、今日動いてみてね。思っていたよりすんなり進むかもしれないよ","「今だ」と思ったら、迷わず動いてみて。今日のひらめきは、流れに乗るための合図だよ","ちいさなラッキーを3つ探してみよう。信号がすぐ青になった、好きな曲が流れた、そんな小さなことでいいよ。気づくほど運が回ってくるよ"]],"正義":["バランス・きちんと",["ちゃんと見てくれている人がいる日。いつもどおり、ていねいにいこう","バランスのとれた判断ができる日","誠実にやってきたことが、ちゃんと伝わる日","きちんとした行動が、いい結果につながる日"],["おたがいの気持ちを半分ずつ聞くと、いい答えが見つかるよ","どちらかががまんしていないか、そっと話してみよう","家のことの分担を見直すと、ふたりが楽に","フェアな話し合いで、気持ちがすっきり"],["正確さが評価される日。数字や時間の確認をていねいに","ルールどおりの丁寧な仕事が、信頼につながるよ","数字や時間の確認をていねいにね","筋の通った意見が、まわりを動かすよ"],["収入と支出のバランスを見直すと安心できるよ","お金の出入りをメモすると、気持ちが落ちつくよ","レシートを整理すると、お金の流れが見えてくるよ","きちんと記録すると、ムダがへる日"],["おたがいに公平な関係が、いちばん長続きするよ","約束をきちんと守ると、信頼がぐっと深まる日","まじめな態度が信頼につながる日","約束を守ると、関係がもっとよくなるよ"],["食事と睡眠のバランスを意識してみて","三食きちんと食べると、体が軽く感じるよ","体の左右のバランスを整えるストレッチを","規則正しい生活で、体が楽になる日"],["きちんとしたことが運を呼ぶ日。お金やレシートの整理をしてみて。身のまわりが整うと、気持ちまですっきりするよ","誠実さが伝わりやすい日。いつもどおり、ていねいに過ごしてね。ちゃんと見てくれている人がいるよ","判断にまよったら、「正しい」より「やさしい」をえらんでみて。どちらも大切だけど、今日はやさしさのほうがうまくいくよ","バランスを整えるのにいい日。今日の予定を見直して、がんばる時間と休む時間のバランスをとってみてね"]],"吊るされた男":["見方を変える",["うまくいかないときは、見る角度を変えるといい日。待つのも立派な作戦だよ","見方を変えると、新しい気づきがある日","今は待つことが大切な時期。焦らなくて大丈夫","いったん立ち止まると、本当に大事なことが見えてくるよ"],["相手の立場から考えると、新しい気づきがあるよ","答えを急がず、相手の気持ちが落ちつくのを待とう","ゆずる気持ちが、ふたりを楽にする日","急いで答えを出さず、ゆっくり話そう"],["すぐに結果が出なくても大丈夫。今は準備の時間だよ","今はじっくり準備する時期。あせらなくて大丈夫","視点を変えると、行きづまりが解けるよ","待つ仕事もりっぱな仕事。焦らずにね"],["大きな買い物は、今日は見送るのが正解","今日は財布を開かない日にしてみよう","お金は使わず、ためる日にしよう","今はがまんの時期。あとでいいことがあるよ"],["相手の立場で考えると、もやもやが晴れるよ","ゆずる気持ちが、人との関係をまるくする日","ちょっとゆずると、関係がまるくなる日","人の意見を聞くと、新しい見方ができるよ"],["ゆっくり休む日。のんびりするのも大事なお仕事","横になって体をのばすだけでも、疲れがとれるよ","体をのばすと、気持ちもほぐれるよ","無理に動かず、体の声を聞いてね"],["見方を変えると、うまくいく日。行きづまったら、いったん手を止めてお茶休憩をしよう。休んだあとに、ちがう角度の答えが見えてくるよ","いつもと反対の方向から、ものごとを見てみて。相手の立場で考えると、思いがけない気づきがあるよ","いつもと逆の順番でやってみるのもおすすめの日。ちょっと変えるだけで、新しいやり方が見つかるかもしれないよ","今日は「待つ」も大事な作戦の日。すぐに結果が出なくてもあせらないでね。待っているあいだに、準備がちゃんと整っていくよ"]],"死神":["区切り・生まれかわり",["ひと区切りつけて、新しくなれる日。いらないものを手放すとすっきりするよ","古いものを手放して、心が軽くなる日","いらないものを手放すと、すっきりするよ","終わりは、新しいはじまりのサイン"],["気持ちを新しくして、ふたりの新しい習慣を始めるのもいいね","ふたりの間の古いわだかまりを、そっと手放そう","昔のことは水に流して、これからの話を","新しい季節の計画を立てるのにいい日"],["終わった仕事はスパッと切りかえて、次の準備へ","ひとつの仕事が終わって、次のステージへ進めそう","古いやり方を見直すのにいい日","区切りをつけると、仕事がスムーズに"],["使っていないサブスクを見直すチャンス","引き落としの明細を見直すと、ムダが見つかるかも","古い財布やカードを整理してみよう","不要な出費をやめるのにぴったりの日"],["合わない関係とは、そっと距離をとっても大丈夫","人間関係がすっきり整理される日","新しい人間関係がはじまりそう","過去のわだかまりが、すっと消えそう"],["古い疲れをリセットする日。たっぷり眠ろう","いつもより早く寝て、体をまるごとリセット","デトックス気分で、お水をたくさん飲もう","生活習慣をひとつ新しくしてみて"],["ひとつの区切りがつく日。いらない物をひとつ手放したり、スマホのアプリを整理したりしてみて。空いた場所に、新しいものが入ってくるよ","終わりは新しいスタートの合図。今日は使っていない物をひとつ片づけてみよう。身のまわりが軽くなると、気持ちも前を向くよ","アプリやフォルダを整理するのにいい日。デジタルのお片づけも、心をすっきりさせてくれるよ","手放すときは「ありがとう、さよなら」と心の中で言ってみて。感謝して手放すと、次のいいことが入ってきやすくなるよ"]],"節制":["ほどよさ・調和",["無理せず、ほどほどがいちばんの日。水分と休けいをしっかりとってね","気持ちと体のバランスがとれる日","心も体もバランスよく過ごせる日","ゆったりしたペースで、うまくいくよ"],["おだやかに話せる日。ゆっくりおしゃべりを楽しんで","相手のペースに合わせると、おだやかに過ごせるよ","ふたりのペースがぴったり合う日","ちょうどいい距離感で、心地よく過ごせるよ"],["やることを詰めこみすぎず、休けいをはさむとうまくいくよ","人と人の間をつなぐ役で、仕事がうまく回るよ","まわりと協力すると、仕事がスムーズに","バランスよく仕事を配分できる日"],["使いすぎに気をつけて、ちょうどいいやりくりを","少しずつためる、を続けられる日","収支のバランスがとれる日","少しずつためるのに向いてる日"],["まわりと自然にあわせられて、場がなごむ日","ちょうどいい距離感で、人づきあいが楽になるよ","間に入って話をまとめる役にぴったり","おだやかな態度で、みんなが安心するよ"],["水分をこまめにとって、体のめぐりをよくしよう","お白湯をゆっくり飲むと、体がととのうよ","腹八分目で、体が軽く感じる日","ぬるめのお風呂で、心も体もととのうよ"],["心と体のバランスを整えたい日。水分をこまめにとって、いつもより少し早めに寝てみて。それだけで明日の調子がぐんとよくなるよ","ほどよさが運を呼ぶ日。ごはんは腹八分目を意識してみよう。体が軽いと、気持ちまで軽くなるよ","やりすぎず、やらなさすぎず、今日は「ほどほど」を意識してみて。ちょうどいいペースが、いちばん長く続くよ","休けいの時間を先に決めておこう。休むことも予定に入れると、がんばる時間がもっと充実するよ"]],"悪魔":["誘惑・ほどほどに",["ついつい誘惑に負けやすい日。食べすぎ・買いすぎには気をつけて","楽しいことに流されやすい日。ほどほどで止めると、もっと楽しいよ","「やめられない」に気づける日","楽しいことはほどほどにすると、もっと楽しいよ"],["甘えすぎに注意しつつ、たまにはいっしょにだらっとするのも◎","いっしょにだらっとする時間も大切に","甘えたい気持ちは、素直に言ってみて","ふたりの「ついやっちゃう」を笑い話に"],["ついダラダラしがちな日。タイマーを使うとシャキッとするよ","気が散りやすい日。通知を切って集中してみて","休けいが長くなりすぎないように","苦手な仕事こそ、最初にやっつけちゃおう"],["「つい」の買い物に注意。カートに入れて一晩おこう","財布を開く前に、10秒だけ考えるくせを","ネットショッピングのアプリは今日はお休み","財布に入れるお金を決めておくと安心"],["ずるずる続く付き合いは、無理しなくて大丈夫","気の進まない誘いは、やさしく断って大丈夫","誘いは気が乗らなければ断ってOK","うわさ話には加わらないのが吉"],["夜ふかしや食べすぎに気をつけてね","寝る前のスマホをひかえると、ぐっすり眠れるよ","スマホの見すぎで目が疲れやすいよ","甘い物はひとつだけにしておこう"],["「つい」が増えやすい日。スマホを置く時間を少しだけ作ってみて。やめたいことから離れると、本当にやりたいことが見えてくるよ","誘惑に気づける日。寝る前の時間を、ゆっくり本を読む時間にしてみよう。心がしずかに落ちついて、ぐっすり眠れるよ","スマホを置く時間を30分だけつくってみて。画面から離れると、まわりのことや自分の気持ちに気づけるよ","寝る前の1時間は、画面を見ないようにしてみよう。鎖はゆるいから、いつでも自分で外せるよ。明日の朝がきっと軽くなるよ"]],"塔":["予定外・切りかえ",["予定が変わっても大丈夫な日。さっと切りかえれば、かえっていい方向に進むよ","急な出来事も、あとからふり返ればいいきっかけに","びっくりすることがあっても、あわてないでね","思いがけない変化が、新しいスタートになるよ"],["思っていることを素直に話すと、おたがいすっきりするよ","予定が変わっても、ふたりで笑い飛ばそう","急な予定変更も、ふたりなら楽しめるよ","本音で話すと、きずなが強くなる日"],["急な変更やトラブルも、落ちついて対応すれば大丈夫","想定外の仕事も、あわてず順番に片づけよう","予定外の仕事がきても、ひとつずつこなそう","変化に強いところを見せられる日"],["急な出費があるかも。少し余裕をもっておこう","財布に少しだけ予備のお金を入れておくと安心","予定外の支払いに備えておこう","大きなお金の判断は、今日は見送ろう"],["思わぬ本音が聞けるかも。落ちついて受けとめてね","ぶつかっても、正直に話せばわかり合えるよ","ぶつかっても、話せばわかり合えるよ","急な誘いや連絡にびっくりしそう"],["急な疲れに注意。予定に休けいをはさんで","びっくりしたあとは、ゆっくり深呼吸して休もう","びっくりして心が疲れたら、ゆっくり休もう","頭痛や肩こりに注意。体をほぐそう"],["予定外のことが起きやすい日。予定に少し余白をつくって、急な変更にそなえておこう。余裕があれば、変化もあわてずに受けとめられるよ","思いがけないことが起きても大丈夫なように、大事なものの置き場所を確認しておいてね。準備があると、心が落ちつくよ","予定どおりにいかなくても、「まあいっか」で気持ちを切りかえよう。変わったあとに、もっといい形が見つかることもあるよ","変化を楽しむくらいの気持ちで過ごしてみて。今までの形がくずれても、それは新しくやり直すチャンスだよ"]],"星":["希望・ねがい",["ねがいごとが近づく日。楽しみな予定を思いうかべると元気が出るよ","心がふっと軽くなる日。明るい未来を思いえがいてみて","希望の光が見えてくる日","心がいやされて、前向きになれる日"],["ふたりの「いつかやりたいこと」を話すと、夢がふくらむよ","相手のいいところを見つけて伝えると、心があたたまるよ","やさしい言葉で、ふたりの心があたたまる日","星空を見ながらおしゃべりするのも◎"],["コツコツ続けてきたことに、明るい見通しが出てきそう","目標がはっきり見えてきて、やる気がわく日","目標を思い出すと、やる気がわいてくるよ","あなたのアイデアが、みんなの希望になりそう"],["楽しみのための貯金がはかどりそう","小さな貯金が、少しずつ実を結んできそう","貯金箱にちょっとずつ入れると、運がめぐるよ","将来のためのお金の計画を立てるのにいい日"],["やさしい言葉をかけ合える、あたたかい日","まわりから、うれしい言葉をかけてもらえそう","まわりからはげまされることがありそう","あなたの笑顔で、まわりも元気になるよ"],["心がいやされる日。好きな音楽でリラックスを","夜はあかりを少し落として、ゆったり過ごそう","よく眠れそうな日。ゆっくり休んでね","深呼吸すると、体のすみずみまで元気になるよ"],["希望がふくらむ日。楽しみな予定を1つ書き出して、わくわくをチャージしてね。楽しみがあると、毎日がもっと輝いて見えるよ","ねがいごとがかないやすい日。ねがいを1つ、心の中でとなえてみよう。思い続けることが、かなえる一歩になるよ","ねがいごとを1つ、手帳に書いてみて。文字にすると、ねがいが少しずつ現実に近づいていくよ","夜空を見上げて、ひと息ついてみて。星を見ると、心がいやされて、明日への元気がわいてくるよ"]],"月":["ゆらぎ・もやもや",["気持ちがゆれやすい日。むずかしい判断はあしたにして、早めに休もう","ぼんやりした気分の日。大事なことは明るいうちにすませよう","はっきりしないことがあっても、焦らなくて大丈夫","不安な気持ちは、夜にふくらみやすいよ。早めに休もう"],["不安なことは、ひとりで抱えずに話してみて","夜の長電話より、早めにおやすみを言い合おう","相手の気持ちがわかりにくい日。素直に聞いてみよう","ゆっくりおしゃべりして、安心を分け合おう"],["思いこみに注意。わからないことは確認してから進めてね","メールや書類は、送る前にもう一度読み返して","あいまいな指示は、ちゃんと聞き返そう","今日は大事な決定を急がないで"],["うますぎる話には気をつけて。契約はよく読もう","お金の話は、ふたりで落ちついているときにしよう","お金の判断は、はっきりしてからにしよう","よくわからない引き落としがないかチェックを"],["うわさ話には乗らないのが吉","人の言葉の裏を考えすぎず、そのまま受けとろう","人の気持ちを深読みしすぎないでね","はっきりしないことは、直接聞くのがいちばん"],["寝不足に注意。今日は早めにおふとんへ","夜は温かいスープで、体の中からぽかぽかに","冷えに注意。あったかくして過ごそう","気持ちが不安定なときは、ゆっくりお風呂に入ろう"],["気持ちがゆらぎやすい日。むずかしいことを決めるのは明日にして、今日は早めに休もう。ぐっすり眠ると、不安が小さくなっているよ","夜は考えごとが大きく見えやすい時間。気になることは、朝になってから見直してね。明るい時間に見ると、案外かんたんに見えるよ","はっきりしない不安は、紙に書き出すと小さくなるよ。書いたら、今日はそこでおしまいにしてね","今日は早寝をいちばんの目標にしよう。月が出ている夜は、心と体を休める時間。休むことが、いちばんの対策だよ"]],"太陽":["元気・成功",["明るい気持ちで過ごせる日。笑顔でいると、うれしいことが集まってくるよ","お日さまみたいに明るく過ごせる日","元気いっぱいで、なんでもうまくいきそう","太陽みたいな笑顔が、まわりを照らす日"],["いっしょに笑う時間が、いちばんのしあわせになる日","ふたりでお日さまの下をお散歩すると、気持ちいいよ","お日さまの下でお散歩すると気持ちいいよ","ふたりの明るい未来の話をしてみて"],["がんばりが認められやすい日。自信を持っていこう","堂々とした発表や報告がうまくいく日","明るい態度で、仕事の雰囲気がよくなるよ","新しいことにも元気にチャレンジできる日"],["金運も明るい日。うれしいお得情報が入ってきそう","家計の数字を見て、うれしい発見がありそう","ポイントがたまっていることに気づきそう","お金の流れが明るい日。でも使うのはほどほどに"],["笑顔がまわりにうつって、人が集まる日","あいさつを元気にすると、いい一日になるよ","誰とでも楽しく話せる日","あなたの明るさが、みんなを元気にするよ"],["元気いっぱい。外の光をあびると気分が上がるよ","朝のお日さまで体内時計をリセットしよう","体を動かすと、もっと元気になれる日","よく食べてよく寝て、絶好調"],["元気いっぱいになれる日。日の光をあびて、お気に入りの服で出かけてみて。明るい気持ちが、うれしいことを引きよせるよ","窓をあけて、朝の光を部屋に入れてみよう。光をあびると、体も心もシャキッと目覚めて、一日がいいスタートになるよ","笑顔がいちばんのお守りになる日。今日は笑顔を意識してみて。あなたの笑顔で、まわりも明るくなるよ","明るい色の小物を身につけてみて。目に入るたびに気分が上がって、一日をごきげんに過ごせるよ"]],"審判":["復活・うれしい知らせ",["前にがんばったことが返ってくる日。うれしい連絡があるかも","眠っていた夢や目標が、また動きだしそう","うれしい知らせが届きそう","もう一度チャンスがめぐってくる日"],["昔の思い出話をすると、ふたりの気持ちがまたあたたまるよ","ふたりの記念日のことを話してみよう","初めて会ったころの気持ちを思い出してみて","ふたりの記念の写真を見返してみよう"],["前に出したアイデアや努力が、いいタイミングで返ってきそう","やり直したかったことに、もう一度チャレンジできる日","がんばりがやっと認められる日","止まっていた仕事が、また動きだすよ"],["忘れていたポイントや払い戻しを思い出すかも","しまいこんでいた商品券や割引券を思い出すかも","前にためたお金が役に立つ日","お金の手続きを見直すと、いいことがありそう"],["しばらく会っていない人とのご縁がよみがえりそう","昔お世話になった人に、近況を伝えてみよう","昔の友だちから連絡がきそう","関係を修復するチャンスの日"],["体の調子が戻ってくる日。軽い運動を再開してみて","元気がよみがえってくる日","元気がよみがえる日","いい目覚めで、すっきり過ごせそう"],["うれしい知らせが届きやすい日。しばらく連絡していない人に、ひと言メッセージを送ってみて。思いがけない、いい返事がくるかもしれないよ","前にがんばったことが報われる日。「もう一回やってみたい」と思っていたことを、思い出してみて。今日はそのチャンスがめぐってきそうだよ","昔の写真を見返して、ほっこりしてみて。がんばってきた自分を思い出すと、これからの元気がわいてくるよ","一度あきらめたことに、もう一回チャレンジしてみて。今のあなたなら、前よりずっと上手にできるよ"]],"世界":["完成・しあわせ",["ひとつのことがきれいにまとまる日。自分に「よくがんばったね」って言ってあげてね","これまでの積み重ねが、ひとつの形になる日","しあわせを実感できる日","やりとげた達成感を味わえる日"],["ふたりで「よかったね」と言い合えることがありそう","これまでのふたりの日々に感謝したくなる日","ふたりの時間が満ち足りた気持ちになる日","これまでの日々に感謝したくなる日"],["ひと区切りがつく日。達成感を味わって、次の目標を決めよう","チームみんなで、ひとつのことをやりとげられそう","大きな仕事が完成しそう","みんなと力を合わせて、いい結果が出るよ"],["目標の貯金や支払いが、ひと区切りつきそう","家計のやりくりが、うまくまとまる日","お金の計画が順調に進む日","やりくりがうまくいって満足できそう"],["みんなと気持ちがひとつになれる日","いろんな人とのつながりに、感謝したくなる日","人の輪が広がって、うれしいことがありそう","まわりの人に感謝が伝わる日"],["心も体も満たされる日。ゆったりのんびりしよう","心も体も満たされる日。のんびり過ごそう","体調が安定して、気持ちよく過ごせるよ","ぐっすり眠れて、すっきり目覚められそう"],["ひとつのことが完成する日。がんばった自分を、ゆっくりお風呂でねぎらってあげて。満たされた気持ちが、次の一歩の力になるよ","これまでをふり返るのにいい日。お気に入りの写真を見返してみよう。ここまで来た自分を、ちょっと誇らしく思えるよ","今日できたことを3つ書き出してみて。積み重ねてきたことが目に見えると、しあわせな気持ちになるよ","ひと区切りついたら、次にやりたいことを1つ決めてみて。完成はゴールであり、新しい旅のはじまりでもあるよ"]]};
const TAROT_REV={"愚者":["気まぐれ・うっかり",["勢いだけで動くと、うっかりミスが出やすい日。出かける前に持ち物チェックを","気持ちが先走りやすい日。ひと呼吸おいてから動こう","うっかりが続きやすい日。予定と持ち物を見直してね","ふわふわしやすい日。足もとをしっかり見ていこう"],["思いつきの約束は、相手の予定も聞いてからにしよう","予定の確認不足に注意。ふたりのカレンダーを見直そう","気分で予定を変えると相手を困らせちゃうかも","大事な話は、落ちついているときにしようね"],["確認不足に注意。送る前にもう一度見直して","思いつきで進めず、手順を確認してからね","締め切りや時間をもう一度チェックしよう","ちょっとしたミスが出やすいよ。見直し1回でぐっと安心"],["「なんとなく」の買い物が増えがち。レシートを見返そう","財布や鍵の置き忘れに注意","支払い期限をうっかり忘れないようにね","よく考えずに申しこむのはやめておこう"],["軽いひと言が誤解されやすいかも。言葉はていねいに","冗談が通じにくい日。言葉えらびをていねいに","約束の時間はいつもより早めに","話を最後まで聞くと、すれちがいが減るよ"],["足もとに気をつけて。急ぐ日ほどゆっくり歩こう","つまずきや転びに注意。ゆっくり歩こう","寝不足で集中力が落ちやすいよ。早めに寝てね","急ぎすぎて疲れないように、休けいをはさもう"],["気持ちが先走りやすい日。出かける前に、持ち物と時間をひとつずつ確認してから動こう。ていねいな準備が、今日いちばんのお守りになるよ","うっかりが起きやすい日だから、予定はいつもより1つ少なめにしてみて。余裕があると、思いがけないことにもあわてずにすむよ","思いつきで動くより、ひと呼吸おいてから決めるとうまくいく日。「本当に今やる？」と自分に聞いてみてね。それだけでミスがぐっとへるよ","今日は「ゆっくり・ていねい」を合言葉にしよう。急がなくても、ちゃんと間に合うよ。落ちついて動いた分だけ、一日が気持ちよく終わるよ"]],"魔術師":["空回り・準備不足",["やる気はあるのに空回りしやすい日。まずは準備をととのえよう","準備不足で空回りしやすい日。まずは道具をそろえよう","言葉だけが先に出やすい日。できることから順番に","焦らず、ひとつずつ形にしていこう"],["言葉が足りなくて伝わらないかも。ちゃんと口に出して","言ったつもり・聞いたつもりに注意","約束はメモに残すと安心","調子のいい返事より、本音で話そう"],["段取りが崩れやすい日。やることリストを作ってから動こう","説明が足りずに誤解されやすいよ。図やメモを使って","やりかけの仕事を先に片づけよう","手順を飛ばすとやり直しになりがち。確認を"],["お得に見えても、本当に必要か考えてから","上手な話には飛びつかないでね","お金の計算はもう一度たしかめよう","よくわからない申しこみは見送りが吉"],["調子のいい話には少し距離をおいて","話を盛りすぎないように、ありのままで","聞き役にまわると、関係がうまくいくよ","軽い約束はしないほうが安心"],["気持ちが先走って疲れやすいよ。こまめに休けいを","頭が疲れやすい日。目を閉じてひと休み","気持ちがせかせかしがち。ゆっくり呼吸しよう","夜はスマホを早めに置いて休もう"],["やることが多くて空回りしやすい日。今日は「これだけは」を1つ決めて、それを確実に終わらせよう。1つ終わると、気持ちがぐっと楽になるよ","いきなり動くより、準備に時間をかけたほうがうまくいく日。段取りを書き出してから始めてみてね。あとで自分に感謝したくなるよ","あれもこれもと手を広げすぎないでね。やることを1つにしぼると、力がちゃんと集まるよ。今日は「少なく、確実に」がいちばん","終わったことにチェックをつけていくと、気持ちが整う日。空回りしていると感じたら、できたことのほうに目を向けてみて"]],"女教皇":["考えすぎ・ひとりでかかえる",["ひとりで考えこみすぎてしまう日。誰かに話すと楽になるよ","ひとりで考えこみやすい日。気持ちを話すと楽になるよ","考えすぎて動けなくなりがち。まずは一歩だけ","不安をためこまないで、言葉にしてみよう"],["気持ちを察してほしい日でも、言葉にしたほうが早いよ","察してほしい気持ちは、言葉で伝えたほうがいいよ","黙りこまずに、ひと言でも話してみて","相手の気持ちを決めつけないで、聞いてみよう"],["完ぺきを目指しすぎないで。7割でOKの日","完ぺきを目指しすぎて時間がかかりそう。7割でOK","ひとりで抱えた仕事は、早めに相談を","細かいことにこだわりすぎないでね"],["お金の不安はひとりでかかえず、家計を見える化すると安心","お金の不安は、数字にして見ると落ちつくよ","心配からの買いだめには気をつけて","ひとりで悩まず、家計のことをふたりで話そう"],["クールに見られやすい日。笑顔をひとつ足して","そっけなく見られやすい日。笑顔をひとつ足して","うわさ話は聞き流すのがいちばん","気をつかいすぎないで、自然体でいいよ"],["頭が疲れやすいよ。目を閉じて深呼吸を","考えごとで眠りが浅くなりがち。寝る前は頭を休めて","肩や首がこりやすい日。ゆっくり回してほぐそう","気持ちのつかれに注意。好きな音楽でひと休み"],["考えすぎて疲れやすい日。「考えるのは今日はここまで」と時間を決めて、あとはゆっくり休もう。答えは、休んだあとのほうが見つかりやすいよ","頭の中だけでぐるぐるしないでね。モヤモヤは紙に書き出すと、思っていたより小さく見えるよ。書いたら、今日はそこでおしまいにしよう","ひとりでかかえこみやすい日。信頼できる人に「ちょっと聞いて」と言ってみて。話すだけで、気持ちがふっと軽くなるよ","今日は答えを急がなくて大丈夫。わからないことは「わからない」のままにして、早めに寝よう。明日の朝の自分が、きっと続きを考えてくれるよ"]],"女帝":["甘えすぎ・ゆるみ",["ゆるみやすい日。のんびりもいいけど、やることは先に片づけよう","のんびりしすぎて、やることが残りやすい日","気がゆるみやすい日。予定は朝に決めておこう","やさしさが甘さにならないように気をつけて"],["甘えすぎに注意。してもらったことに「ありがとう」を","甘えすぎて相手を疲れさせないようにね","してもらったことに、ありがとうを忘れずに","ふたりの家事の分担を見直してみよう"],["ペースが落ちやすい日。小さな目標を決めると進むよ","のんびり気分で仕事が遅れがち。午前中に大事なことを","人のお世話をしすぎて、自分の仕事が遅れないように","やることリストで、今日の分を確認しよう"],["おやつが続きすぎないように、今日はひかえめに","なんとなくの出費が増えがち。財布の中を確認してね","食費が増えやすい日。冷蔵庫の中身をチェック","今日はお金を使わない日にしてみよう"],["お世話をしすぎて疲れないでね","世話を焼きすぎないで、見守るのも大事","頼まれごとは、できる範囲だけでいいよ","人に合わせすぎて疲れないでね"],["食べすぎに注意。腹八分目でいこう","食べすぎ・飲みすぎに注意","ゴロゴロしすぎて体がだるくなりがち。少し歩こう","寝る前のおやつはひかえめに"],["自分にやさしくするのは大切だけど、今日はだらけすぎないバランスを意識してみて。休む時間とやる時間を分けると、どちらも気持ちよく過ごせるよ","ついゆるみやすい日。やることを1つだけ決めて、それだけは片づけよう。1つ終わると、残りの時間を心から楽しめるよ","人に甘えたくなる日。甘えてもいいけど、そのあと「ありがとう」をちゃんと伝えてね。それで関係がもっとあたたかくなるよ","ゆるむ時間ときっちりする時間を、はっきり分けてみて。メリハリがつくと、ゆるむ時間がもっと心地よくなるよ"]],"皇帝":["がんこ・ひとりで背負う",["がんばりすぎてカチコチになりやすい日。肩の力を抜いてね","かたくなりすぎず、ゆるめる時間もつくってね","思いどおりにいかなくても、自分を責めないで","ひとりで背負いこまず、まわりに頼ってみて"],["「こうあるべき」を押しつけないように、相手の考えも聞いてみて","自分のやり方を押しつけないように","相手の意見も「なるほど」と聞いてみよう","強い言い方になりやすい日。ひと呼吸おいてね"],["全部ひとりでやろうとしないで。頼るのも大事な仕事","全部自分でやろうとしないで、任せてみよう","ルールにこだわりすぎて、まわりが疲れないように","急な変更にも、少しだけ柔らかく対応してね"],["見栄の出費に注意。必要かどうかで決めよう","いい物をそろえたくなっても、今日は見送ろう","予算オーバーしやすい日。レシートを確認しよう","人にいいところを見せるための出費はひかえめに"],["言い方がきつく聞こえやすい日。やわらかい言葉で","まとめ役で疲れたら、ほかの人にバトンタッチを","上下関係で気をつかいすぎないで","意地をはらずに、ゆずってみるのも大事"],["肩こりや頭痛に注意。ストレッチでほぐそう","肩こり・頭痛に注意。ストレッチでほぐそう","がんばりすぎて疲れがたまりやすいよ","夜は仕事のことを考えすぎないようにね"],["がんこになりやすい日。ゆずれるところを1つだけゆずってみて。ちょっと力をぬくだけで、話がすっとまとまることもあるよ","ぜんぶひとりで背負わなくて大丈夫な日。「手伝って」と言ってみよう。頼られるとうれしい人は、思っているよりたくさんいるよ","完ぺきを目指すと疲れてしまう日。今日は60点でOKにしよう。肩の力をぬいたほうが、結果的にうまくいくよ","自分のやり方にこだわりすぎないでね。人の意見を1つだけ取り入れてみると、思っていたより楽に進むかもしれないよ"]],"教皇":["決まりにしばられる・かたくなる",["決まりごとにとらわれすぎてしまう日。ちょっとだけ柔らかく考えてみて","決まりごとにしばられやすい日。少しだけ柔らかく考えてみて","「こうしなきゃ」が強くなりがち。肩の力を抜こう","人の意見に流されすぎないで、自分の気持ちも大切に"],["正しさより、相手の気持ちを大事にしよう","「ふつうはこう」より「ふたりはどうしたい？」を大事に","ルールで相手をしばらないようにね","思いこみで決めつけず、話を聞いてみて"],["マニュアルどおりでうまくいかないときは、相談してみて","やり方にしばられず、目的を思い出してみて","前例にこだわりすぎないで、新しい方法も考えてみよう","アドバイスはおしつけにならないように"],["人にすすめられた物を、なんとなく買わないように","人にすすめられた物を、すぐに買わないようにね","よくわからない契約は、いったん持ち帰ろう","お金のことは、公式の情報で確認してね"],["アドバイスが「おせっかい」に聞こえやすい日。聞かれてから答えよう","人の生き方に口を出しすぎないようにね","聞かれたときだけ答えるくらいがちょうどいい","上の人の言うことを、全部うのみにしなくて大丈夫"],["生活リズムが乱れやすいよ。寝る時間だけは守ろう","生活リズムが乱れやすい日。寝る時間だけは守ろう","気をつかいすぎて疲れやすいよ。ひと休みしてね","かたい姿勢が続くと疲れるよ。のびをしよう"],["「〜しなきゃ」にしばられやすい日。今日は「ねばならない」を1つだけ手放してみて。やらなくても大丈夫なことは、意外と多いよ","いつものやり方が窮屈に感じる日。ひとつだけ順番や方法を変えてみよう。ちょっとの変化で、気分も新しくなるよ","まわりの意見より、自分の気持ちに正直になっていい日。「わたしはどうしたい？」と聞いてみて、ひとつえらんでみよう","決まりごとにとらわれすぎず、少しだけ自由にやってみて。いつもとちがう方法が、思いがけずしっくりくるかもしれないよ"]],"恋人":["迷い・すれちがい",["あれこれ迷いやすい日。決められないことは、明日に回してOK","あれもこれも気になって、迷いやすい日","決めきれないことは、無理に今日決めなくて大丈夫","気持ちがゆれる日。大事な判断は明日に"],["ちょっとしたすれちがいに注意。予定は口で確認しよう","予定の行きちがいに注意。口で確認しよう","ちょっとしたすれちがいは、早めに話して解消を","相手の気持ちを試すようなことはしないでね"],["気の合わない人と組むことに。割りきって進めよう","気の合わない人とも、割りきって進めよう","意見が割れたら、目的にもどって考えてみて","えらべないときは、上の人に相談しよう"],["目移りしやすい日。買い物は1つにしぼって","迷った物は、今日は買わないのが正解","ほしい気持ちが強いときこそ、ひと晩おこう","人にあわせた出費はひかえめに"],["八方美人になりすぎないで。断ってもいいんだよ","気が乗らない誘いは、やさしく断っても大丈夫","気をつかいすぎて疲れないようにね","ちょっとした誤解は、すぐに言葉でほどこう"],["気分のアップダウンが大きいかも。甘い物はほどほどに","気分のアップダウンに注意。甘い物はほどほどに","迷いごとで疲れやすいよ。早めに休もう","深呼吸して、気持ちを落ちつけよう"],["迷いやすい日。いろいろ考えすぎたら、いちばん大切なことを1つだけえらんでみて。軸が決まると、ほかのことも自然に決まっていくよ","大きな決めごとは、今日はお休みにしよう。気持ちが落ちついている日に決めたほうが、あとで後悔しないよ","すれちがいが起きやすい日。迷ったら紙に書き出して、くらべてみてね。目に見える形にすると、自分の本音がわかるよ","今日は「保留」もりっぱな答えだよ。すぐに決めなくていいこともあるからね。時間をおくと、自然と答えが見えてくるよ"]],"戦車":["あせり・暴走",["あせって空回りしやすい日。いったん止まって深呼吸","気持ちがあせって空回りしやすい日。いったん止まろう","進む方向を見直すと、うまくいくよ","勢いだけで動かず、地図を確認してから"],["ペースを相手に合わせると、ケンカを防げるよ","相手のペースに合わせると、ケンカを防げるよ","予定を詰めこみすぎないようにね","急がせるようなことは言わないように"],["スピードより正確さを大事に。ミスに注意","一気に片づけようとせず、半分ずつ進めよう","強引に進めると反発されやすいよ","締め切りに追われる前に、早めに手をつけよう"],["勢いの大きな買い物はストップ","今日は大きなお金を動かさないでおこう","急いで決めた申しこみは見直そう","思いつきの出費が重なりやすい日"],["強引に進めると反発されやすいよ。まわりを見て","強引になりやすい日。まわりの声を聞いて","主導権を争わず、ゆずってみよう","せかすような言い方に気をつけてね"],["急いでのけがや、ぶつけに注意","急いで動いて、ぶつけたり転んだりしないように","疲れていることに気づきにくい日。休けいを予定に","運転や移動はいつもよりゆっくりね"],["気持ちが先に走りやすい日。今日はブレーキを上手に使ってね。いったん止まって確認するだけで、大きなミスを防げるよ","あせって動くとつまずきやすい日。出発の前に、ひと呼吸おいてから動こう。落ちついたぶんだけ、ちゃんと前に進めるよ","予定をつめこみすぎないでね。1つへらして余裕をつくると、気持ちにも時間にもゆとりが生まれるよ","「急がば回れ」を思い出してみて。遠回りに見えても、ていねいな道のほうが結局早く着くよ。今日はスピードより確実さを大切に"]],"力":["がまんしすぎ・自信がゆらぐ",["がまんしすぎて心がつかれやすい日。弱音をはいてもいいんだよ","がまんしすぎて、心が疲れやすい日","弱音をはいても大丈夫。むりしないでね","自信がゆらいでも、あなたの力はちゃんとあるよ"],["言いたいことをためこまないで、やさしく伝えよう","「ちょっとしんどい」を素直に言ってみて","がまんばかりにならないように、気持ちを話して","相手にも頼っていいんだよ"],["自信がゆらいでも大丈夫。今までのがんばりを思い出して","自信がゆらいでも、今までのがんばりを思い出して","ひとりで抱えた仕事は、手伝ってもらおう","できないことは「できない」と言っていい日"],["ストレス発散の買い物に注意","疲れているときは、お金の判断をお休みに","がまんの反動で使いすぎないようにね","今日は財布をカバンの奥にしまっておこう"],["苦手な人とは、無理にがんばって付き合わなくてOK","苦手な人とは、無理に付き合わなくてOK","人に合わせすぎて疲れないように","断ることも、やさしさのひとつだよ"],["疲れがたまりやすい日。早めに休もう","肩の力を抜いて、ゆっくりストレッチを","気持ちのつかれが体に出やすいよ。ゆっくりしてね","あったかい物を飲んで、ひと息ついて"],["がまんしすぎて疲れやすい日。できなかったことより、できたことを数えてみて。思っていたより、ちゃんとがんばれているよ","自信がゆらぎやすい日。今日できたことを3つ数えてみよう。どんなに小さなことでもいいよ。数えるうちに、心が落ちついてくるよ","今日は人より自分をいちばん大事にしていい日。無理をしているなと感じたら、少しだけ休けいをとってね","「まあいっか」と言ってみて。ぜんぶ完ぺきじゃなくても大丈夫だよ。力をぬいたぶんだけ、心に余裕が戻ってくるよ"]],"隠者":["ひきこもりすぎ・ひとりぼっち感",["ひとりでかかえこみやすい日。少しだけ誰かと話してみて","ひとりで抱えこみやすい日。少しだけ誰かと話してみて","閉じこもりがちな気持ちを、ちょっとだけ外に向けよう","さびしい気持ちは、言葉にすると軽くなるよ"],["ひとり時間が長すぎると、さびしくさせちゃうかも","ひとり時間のあとは、ちゃんと顔を見て話そう","連絡をこまめにすると安心してもらえるよ","いっしょにできることを、ひとつ見つけてみて"],["わからないことは、ひとりで悩まず聞いてみよう","ひとりで考えるより、聞いたほうが早い日","報告・連絡・相談を意識してみて","こもって作業しすぎず、ときどき声をかけて"],["お金のことはひとりで悩まず、相談すると安心できるよ","家計のことは、ふたりで数字を見ながら話そう","節約にこだわりすぎて、必要な物まで減らさないで","ひとりで決めずに、ふたりで話してみて"],["連絡をためこまないで、短くても返事をしよう","返事が遅れたら、ひと言あやまれば大丈夫","ひと言の声かけで、距離がちぢまるよ","まわりはあなたと話したいと思ってるかも"],["家にこもりすぎ注意。少し外の空気を吸おう","家にこもりすぎに注意。少し外の空気を吸おう","日の光をあびると、気分が軽くなるよ","軽く体を動かして、血のめぐりをよくしよう"],["ひとりで考えこみすぎやすい日。身近な人に「どう思う？」とひと言聞いてみて。自分では思いつかないヒントがもらえるよ","部屋にこもりがちになる日。近くの公園やコンビニまで、ちょっとだけ外に出てみて。外の空気を吸うだけで、気分が切りかわるよ","ひとりぼっちに感じたら、誰かにメッセージをひとつ送ってみて。短いあいさつでも、つながりを感じられるよ","少しだけ外に出て、空を見上げてみよう。広い空を見ると、悩みがちょっと小さく感じられるよ"]],"運命の輪":["タイミングのずれ",["タイミングがずれやすい日。思いどおりにいかなくても、流れはまた変わるよ","うまくいかない日もあるよ。流れが戻るのを待とう","思いどおりにいかなくても、焦らなくて大丈夫","今日は流れに逆らわず、待つのが正解"],["予定が合いにくい日。無理に決めず、また今度でOK","会えない日が続いても、メッセージでつながろう","すれちがいは一時的なもの。気にしすぎないで","ふたりのリズムがずれても、ゆっくり合わせていこう"],["チャンスは焦らず次を待とう","タイミングが合わないときは、別の日に回そう","思わぬ変更があるかも。余裕をもって","今日は準備の日と考えよう"],["思わぬ出費があるかも。予備のお金を残しておこう","大きな支払いは慎重に決めよう","お金の流れが止まりやすい日。大きな支払いは慎重に","今日は財布のひもを固くね"],["すれちがいは一時的。気にしすぎないで","連絡がすれちがいやすい日。返事はゆっくり待とう","タイミングが合わなくても、気にしないで","人間関係の波は、自然とまた良くなるよ"],["体調の波が下がりめ。いつもより早めに休もう","体調の波が下がりめ。早めに休もう","季節の変わり目で疲れやすいよ","無理せず、いつものペースでね"],["タイミングがずれやすい日。今日は「待つ」のが正解だよ。無理に動かなくても、流れはまた必ず戻ってくるからね","思いどおりにいかなくても、自分のせいじゃない日。がんばりすぎず、ゆっくりいこう。肩の力をぬくと、気持ちが楽になるよ","うまくいかないことは、明日にまわして大丈夫。今日はできることだけやって、早めに休もう。明日はまた流れが変わるよ","焦りそうになったら、深呼吸してみて。タイミングが合わない日は、準備をととのえる日だと思えば大丈夫だよ"]],"正義":["かたより・不公平に感じる",["ちょっと不公平に感じることがある日。でも感情的にならず落ちついてね","白黒はっきりさせたい気持ちを、少しだけおさえて","かたよった見方になりやすい日。いろんな角度から考えて","感情的になりそうなときは、ひと呼吸おいて"],["どっちが正しいかより、どうしたら楽になるかを話そう","どちらが悪いかより、これからどうするかを話そう","責めるような言い方にならないように","家事の負担がかたよっていないか、確認してみて"],["書類や数字のミスに注意。ダブルチェックを","ルールの細かいところで、もめないように","評価に納得いかなくても、腐らずにいこう","細かいルールにとらわれすぎないで"],["計算まちがいや払い忘れに注意","レシートをためこまず、今日のうちに整理を","割り勘やお金の貸し借りは、きちんと記録を","請求の内容をよく確認してね"],["白黒つけたくなっても、今日はグレーでOK","正論より、思いやりのある言い方をえらぼう","人のミスを責めすぎないようにね","不公平に感じたら、やさしく伝えてみよう"],["食事のかたよりに注意。野菜をひとつ足そう","片側ばかり使っていないか、体のバランスを意識して","姿勢のかたよりで肩がこりやすいよ","寝る時間がずれやすい日。いつもどおりに"],["不公平に感じることがありそうな日。でも今日は、正しさよりやさしさをえらんでみて。そのほうが、あとで気持ちよく過ごせるよ","こだわりすぎて疲れやすい日。小さなことなら「どっちでもいいよ」と言ってみて。ゆずったぶん、心に余裕が生まれるよ","今日は「お互いさま」を合言葉にしよう。相手にも事情があるかもと思うだけで、イライラがすっと小さくなるよ","気持ちがかたよりやすい日だから、大事な答えは急いで出さなくていいよ。気持ちが落ちついてから決めれば大丈夫"]],"吊るされた男":["むだながまん・足ぶみ",["がまんしても状況が変わらない日。やり方を変えてみよう","同じことのくり返しに疲れたら、ちがう道を探してみて","むだながまんはやめて、動いてみるのも◎","足ぶみが続いても、自分を責めないでね"],["ひとりでがまんしないで、ちゃんと気持ちを伝えて","言いたいことをのみこまず、やさしく伝えよう","気をつかいすぎて疲れないでね","がまんよりも、話し合いをえらぼう"],["足ぶみが続いても、自分を責めないでね","同じところで止まっているなら、相談してみよう","がまんして抱えた仕事は、早めに手放して","やり方を変えると、すっと進むかも"],["「いつか使う」で物をためこまないように","もったいないと思ってためた物を、ひとつ整理しよう","使っていないサービスがないか見直してみて","お金のことでがまんしすぎず、ふたりで話そう"],["無理に合わせすぎなくていいよ","頼まれごとは、無理なら断っていいんだよ","自分の気持ちも大切にしてね","いい人でいようとしすぎないで"],["同じ姿勢が続くと疲れるよ。こまめに体を動かそう","体が重いときは、ゆっくりお風呂で温まろう","だるさが出やすい日。早めに休もう","血のめぐりをよくするストレッチを"],["がまんしなくていいことまで、がまんしていない？ 今日は手放せるがまんを1つ見つけてみて。それだけで心がずっと軽くなるよ","無理に合わせすぎて疲れやすい日。今日は「いや」と言える自分を大切にしてね。ちゃんと断るのも、やさしさのひとつだよ","今日は人より自分の気持ちを優先していい日。「わたしはどうしたい？」を大切にすると、足ぶみから抜け出せるよ","同じところで止まっている気がしたら、いつもとちがうことを1つやってみて。小さな変化が、動き出すきっかけになるよ"]],"死神":["手放せない・切りかえにくい",["終わったことを引きずりやすい日。ゆっくりでいいから気持ちを切りかえよう","気持ちの切りかえに時間がかかっても大丈夫","変わることがこわいときは、小さく始めてみて","手放せなくても、自分を責めないでね"],["前のことをむし返さないで、これからの話をしよう","昔のケンカは、もう話題にしないでおこう","変化をこわがらず、相手の気持ちも聞いてみて","いつものパターンから少しだけ抜けてみよう"],["切りかえがおそくなりがち。小さなことから片づけて","終わったことは、ひと区切りつけて次へ","終わらせるべき仕事をずるずる続けないように","古いやり方にこだわりすぎないでね"],["使っていない物にお金を払い続けていないか確認を","もう使わないカードや会員を整理してみよう","解約し忘れがないかチェックしよう","古い習慣の出費を見直してみて"],["気まずい関係も、時間が解決してくれるよ","終わった関係を、無理につなぎとめなくていいよ","過去のことにとらわれすぎないで","無理に関係を変えようとしなくて大丈夫"],["だるさが残りやすい日。ぬるいお風呂でリセット","体がだるいときは、ゆっくり湯船につかろう","寝つきが悪くなりがち。寝る前はゆっくりしよう","体の重さを感じたら、早めに休もう"],["切りかえにくい日。なかなか手放せないことがあっても大丈夫。「もういっか」と言えたら、それだけで今日の勝ちだよ","過去にとらわれやすい日。昔の写真を少しだけ整理してみて。思い出を大切にしまうと、気持ちが前に向きやすくなるよ","今日はひとつだけ、古い物を片づけてみよう。小さな片づけが、気持ちを切りかえるスイッチになるよ","過去のことより、明日のことを考えてみて。明日のちいさな予定を1つ決めると、前に進む気持ちが生まれるよ"]],"節制":["バランスがくずれる",["バランスがくずれやすい日。やることを詰めこみすぎないでね","やることが多すぎるときは、ひとつ減らそう","がんばりすぎと休みすぎ、どっちにも注意","気持ちがかたよりやすい日。ゆっくり深呼吸"],["おたがいのペースがずれがち。どっちかに合わせすぎないで","話す時間と、ひとりの時間のバランスをとろう","どっちかががまんしていないか、話してみて","ゆっくり時間をとって、気持ちを合わせよう"],["仕事に偏りすぎて休みがないかも。休けいを予定に入れて","休けいをとらずにがんばりすぎないで","いろいろ同時に進めると混乱しやすいよ。ひとつずつ","人によって態度が変わらないように気をつけて"],["うっかり使いすぎに注意。残高をチェックしてみよう","今週使ったお金を、ざっとふり返ってみよう","収支のバランスがくずれやすい日","今日はお金を使わない日にしてみよう"],["人に合わせすぎて疲れないように","みんなにいい顔をしすぎないでね","板ばさみになりやすい日。無理しないでね","まわりに気をつかいすぎず、自然体で"],["水分不足や冷えに注意。あったかい飲み物を","冷たい飲み物はひかえめにしよう","食事のリズムがくずれやすいよ","寝不足に注意。今日は早めにおふとんへ"],["バランスがくずれやすい日。疲れたなと思ったら、ひと休みしてからまたはじめよう。休むのも、ちゃんと前に進むための一歩だよ","がんばりすぎたり、ゆるみすぎたりしやすい日。今日は「ちょうどいい」を探してみて。真ん中あたりがいちばん心地いいよ","予定がつまりすぎていないか見直してみて。1つへらすだけで、心にも体にも余裕が戻ってくるよ","今日はスピードより、ゆっくりていねいに。ひとつひとつ落ちついてやれば、くずれたバランスも自然と戻ってくるよ"]],"悪魔":["ぬけ出せる・気づき",["「やめられない」から抜け出せる日。小さなことから手放してみて","手放したかったことを、やめられる日","気づきのチャンス。いらない習慣をやめられそう","心が軽くなる日。しばりから自由になれるよ"],["甘えぐせを見直すと、ふたりがもっと楽になるよ","なんとなく続けていたことを、ふたりで見直そう","おたがいに自由な時間を大切にしよう","思っていたことを話すと、すっきりするよ"],["ダラダラ時間を減らすと、ぐっとはかどるよ","後回しぐせを直すチャンス。ひとつだけ今やろう","やめたかった悪いくせを直せる日","集中できる環境を整えてみて"],["ムダづかいに気づいて、やめられるチャンス","使っていない定期購入や自動更新がないか確認を","引き落としを見直すと、ムダが見つかるよ","お金の使いかたを変えるいいきっかけに"],["しんどい付き合いから、そっと離れられそう","いやなことはいや、と言える日","自分の気持ちに正直になれる日","いやなことは「いや」と言えそう"],["夜ふかし習慣を見直すのにいい日","夜食をやめると、朝がすっきりしそう","体にいい習慣をひとつ始めてみよう","早寝早起きで体がすっきりしそう"],["やめたかったことから、ぬけ出せそうな日。スマホを置く時間を作ってみて。小さな一歩でも、ちゃんと自由に近づいているよ","夜は早めにスマホを充電器にさしておこう。手の届かないところに置くだけで、自然とやめられるよ","やめたいことを1つ紙に書いてみて。言葉にすると、自分の気持ちがはっきりして、ぬけ出しやすくなるよ","気づけた今日はチャンスの日。ひとつ手放すと、ひとつ心が軽くなるよ。できることから少しずつで大丈夫"]],"塔":["じわじわ変わる・不安が残る",["大きな変化はないけど、もやもやが残りやすい日。気になることは早めに確認を","気になっていることは、そのままにしないでね","小さな不安は、早めに解消しよう","変わるのがこわいときは、少しずつで大丈夫"],["小さな不満はため込まずに、今日のうちに話そう","がまんしていることがあれば、少しずつ話そう","気になっていることを、やわらかく伝えてみて","がまんがたまると爆発しちゃうよ。こまめに話そう"],["気になるところを放っておくと後で大変。今のうちに直そう","ほころびを見つけたら、早めにつくろおう","小さなミスを見つけたら、すぐに報告を","古いやり方の問題点を、そっと見直してみて"],["細かい出費の積み重ねに注意","財布の中のレシートを整理してみよう","引き落とし日を確認しておこう","小さなムダを見つけて減らそう"],["言いにくいことは、やわらかく伝えると大丈夫","気まずいときは、あいさつだけでも続けよう","ぎくしゃくしても、時間をおけば落ちつくよ","気になる関係は、無理に変えなくてOK"],["なんとなくの不調は、早めに休んで回復を","ストレスがたまったら、ゆっくり深呼吸","寝不足が続いていないか見直してね","ストレスをためこまないで、お風呂やストレッチでリセット"],["気になっていることが、少しずつ大きくなりやすい日。小さなうちに1つ片づけておこう。早めに動くほど、気持ちが楽になるよ","心配ごとをひとりでかかえないでね。だれかに相談してみると、思っていたより早く解決するかもしれないよ","もやもやした気持ちは、早めに言葉にしてみて。ためこまずに話すことで、大きな変化を小さくおさえられるよ","備えあれば憂いなしの日。気になることの準備を1つだけしておこう。準備ができると、不安がすっと小さくなるよ"]],"星":["自信が持てない・あきらめそう",["ちょっと自信をなくしやすい日。でも希望はちゃんと残ってるよ","元気が出ない日もあるよ。ゆっくり休んで大丈夫","思いどおりにいかなくても、あきらめなくて大丈夫","理想が高すぎて疲れないように、一歩ずついこう"],["理想と比べすぎないで。今のふたりのいいところを見つけて","「ありがとう」をひとつ伝えると、気持ちが明るくなるよ","期待しすぎて、がっかりしないようにね","小さなしあわせを、ふたりで数えてみよう"],["思いどおりの結果じゃなくても、続ければ大丈夫","小さな目標をひとつクリアして、自信をとりもどそう","自信がなくても、あなたのがんばりは見てくれてるよ","目標を小さく分けると、進みやすいよ"],["貯金が思うように進まなくても、続けることが大事だよ","貯金の目標を、手の届く金額にしてみよう","目標の金額を少し見直してみよう","焦ってお金をふやそうとしないでね"],["人と比べすぎないでね","気分が沈んだら、話しやすい人と話してみて","さびしい気持ちは、誰かに話してみて","自分のいいところを思い出そう"],["気持ちが疲れやすいよ。お気に入りのぬいぐるみをぎゅっとして回復を","気持ちがしずむ日は、あったかい飲み物でひと息","なんだか元気が出ないときは、早めに寝よう","日の光をあびると、気分が明るくなるよ"],["自信が持てなくなりやすい日。自分をほめるひと言を、声に出して言ってみて。言葉にすると、少しずつ心に届いていくよ","あきらめそうになったら、小さなしあわせを3つ探してみて。あったかいお茶や、きれいな空でいいよ。希望はちゃんと近くにあるよ","今日できたことを1つ書き出してみて。どんなに小さくてもいいよ。書いた分だけ、自分を信じる力が戻ってくるよ","大きな希望が見えなくても大丈夫。今日は小さなしあわせを見つけることに集中しよう。それがまた星を輝かせてくれるよ"]],"月":["もやが晴れる・はっきりする",["不安だったことが、少しずつはっきりしてくる日","迷っていたことに、答えが出そう","もやが晴れて、気持ちが軽くなりそう","わからなかったことの答えが見えてくるよ"],["わからなかった相手の気持ちが見えてきそう","思いきって気持ちを聞くと、ほっとできるよ","誤解がとけて、ふたりの空気がやわらぐよ","素直に話すと、安心できる日"],["あいまいだったことが決まって進めやすくなるよ","止まっていた話が、すっと動きだしそう","問題の原因がはっきりしそう","見えなかった課題に気づけるチャンス"],["不安な出費の正体がわかって、すっきりしそう","気になっていた支払いの理由がわかりそう","家計のなぞが解けそう","明細を見直すと、安心できるよ"],["誤解がとけて、気持ちが楽になりそう","思いこみがとけて、相手のことがわかりそう","うわさの真相がわかって、ほっとしそう","人間関係のもやもやが晴れる日"],["眠りが深くなりそう。早寝で回復しよう","ぐっすり眠れて、朝すっきりしそう","体の不調の原因に気づけるかも","心が落ちついて、体も楽になる日"],["もやもやが晴れてくる日。まだ残っている気持ちは書き出してみて。書くうちに、もっとすっきりして、答えが見えてくるよ","気になっていることは、明るいうちに片づけてしまおう。今日は迷いが晴れやすいから、動けば一気に進むよ","はっきりさせたいことがあったら、1つだけ確認してみて。ちゃんと確かめると、不安がすっと消えていくよ","大事なことは、明るい時間にすませておこう。頭がすっきりしている時間に動くと、いい判断ができるよ"]],"太陽":["元気が空回り・ちょっとお疲れ",["元気はあるけど空回りしやすい日。笑顔は忘れずに、ペースはゆっくり","いつもより少し静かに過ごすと、調子が戻るよ","ちょっとお疲れ気味。無理に明るくしなくて大丈夫","がんばりが見えにくくても、ちゃんと進んでるよ"],["はしゃぎすぎて相手を疲れさせないように","相手のペースに合わせて、のんびり過ごそう","ふたりでゆっくり過ごす時間をとろう","テンションの差に気をつけて、相手に合わせてみて"],["がんばりが見えにくい日。それでもちゃんと進んでるよ","結果を急がず、こつこつ続けよう","自信過剰にならないように、確認はていねいに","張りきりすぎて空回りしないようにね"],["気分で使いすぎないように","楽しい気分のときこそ、財布はしまっておこう","浮かれた出費に注意","今日はお財布をしまっておこう"],["明るさが押しつけにならないように、相手の様子を見て","盛りあがりすぎたら、ひと息ついて相手の話も聞こう","気をつかいすぎて疲れないでね","調子にのった冗談には気をつけよう"],["日焼けや乾燥、つかれ目に注意","元気なつもりでも、早めに寝るのが◎","はしゃいだあとは、しっかり休もう","元気そうに見えて、疲れがたまっているかも"],["元気が空回りしやすい日。今日はほどほどの元気でいこう。全力じゃなくても、ちゃんと楽しく過ごせるよ","ちょっとお疲れぎみの日。今日はがんばりすぎない日にしよう。休んだぶん、また明るい元気が戻ってくるよ","ゆっくり休むのも、元気のひけつだよ。今日は自分をいたわる時間を作ってね","がんばりすぎたなと思ったら、ひと休みしよう。太陽も雲にかくれる日があるよ。休んだあとは、また明るく照らせるよ"]],"審判":["チャンスを見のがす・思い出にしばられる",["昔のことが気になりやすい日。今の自分を大事にしよう","過去は過去。今日からの自分を楽しもう","チャンスを逃したと思っても、また次があるよ","過去にとらわれず、前を向いていこう"],["昔のことを持ち出さず、今日の話をしよう","昔の話より、次のお休みの話をしよう","過去と比べずに、今のふたりを大切に","返事を待ちすぎないで、自分から話してみよう"],["チャンスは何度でも来るよ。次のために準備を","返事を待つ間は、別の仕事を進めよう","前の失敗を気にしすぎないでね","返事が遅くても、焦らずに待とう"],["払い忘れや返し忘れがないか確認を","返し忘れている物がないか確認しよう","手続きのしめきりをチェックしよう","昔の契約を見直してみて"],["連絡はこちらからしてみると、すれちがいが解けるよ","昔の人間関係にこだわらず、今を大切に","過去のわだかまりは、無理にほどかなくていいよ","返事がなくても気にしすぎないで"],["寝不足が出やすい日。早めに休もう","起きたら、まずお水を1杯飲もう","目覚めが悪いときは、朝の光をあびて","疲れがたまっているかも。ゆっくりしてね"],["過去のことが気になりやすい日。でも今日は、「今」できることに目を向けてみよう。小さな一歩が、新しいチャンスにつながるよ","明日の楽しみを1つ決めてから寝よう。先の楽しみがあると、気持ちが自然と前を向くよ","昔のことを考えるより、明日の楽しみを考えてみて。思い出は大切にしまって、新しい一日を迎えよう","チャンスを逃したと感じても大丈夫。今日の自分をほめてあげて。がんばっている自分に気づくと、次のチャンスが見えてくるよ"]],"世界":["あと一歩・やり残し",["もう少しで完成なのに、あと一歩が足りない日。あせらず仕上げよう","あと少しのところで、ひと息入れても大丈夫","やり残しがないか見直そう","ゴールは目の前。最後まで気をぬかずに"],["ふたりの予定、やり残しがないか確認しよう","ふたりで決めたことを、最後までやりとげよう","途中で投げ出さず、最後まで話し合おう","小さな約束を守ると、関係がもっとよくなるよ"],["最後の仕上げを丁寧に。見直しで完成度アップ","完成まであと一歩。最後の確認をしっかりと","詰めが甘くなりやすい日。チェックをていねいに","あと少しのところで止まっている仕事を進めよう"],["支払いや手続きのやり残しがないかチェック","お金の手続きは、最後まで確認してね","目標まであと少し。もうひとがんばり","お金の計画を見直してみよう"],["まとまりかけの話は、もうひと押しの声かけで","話がまとまりそうなときこそ、ていねいに","仲間はずれにされた気がしても、気にしすぎないで","最後まで人の話を聞いてみよう"],["疲れが残りやすいよ。今日はゆっくり休もう","がんばったあとは、しっかり休むのも大事","体の小さな不調を放っておかないでね","いつもより早めに寝よう"],["あと一歩のところまで来ている日。残りの1つを片づけて、すっきりしよう。最後までやりきると、気持ちがぐっと軽くなるよ","今日は最後までやりきることを目標にしてみて。ゴールは目の前だよ。あと少しの力で、ちゃんとたどりつけるよ","やりかけのことを1つ終わらせよう。小さなことでも、ひとつ完成させると達成感が味わえるよ","完成まであと少し。「あと少し」の時間を楽しんでいこう。あせらず進めば、ちゃんとゴールにたどりつくよ"]]};
const tPick=(x,i,day,salt)=>{const a=x[i];if(!Array.isArray(a))return a;let h=2166136261;for(const c of day+"|"+i+"|"+(salt||"")){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return a[(h>>>0)%a.length]};
const tarotOf=day=>{let h=2166136261;for(const c of "yumeiro-tarot-"+day){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)%22};
const FOPEN_K="yumebell_fopen",TAROT_K="yumebell_tarot";
// 🃏 本物のタロットと同じく、ボタンを押したときに22枚をまぜて1枚引く（正位置・逆位置も半々）。引いたカードはその日の分として保存して、引き直しはしない（2026-11-27）
const tGet=()=>{try{return JSON.parse(localStorage.getItem(TAROT_K)||"{}")}catch(e){return{}}};
const tRec=day=>{const o=tGet();return o[day]||null};
// 🃏 自分で引く演出：裏むきのカードを扇形にならべて、タップした1枚を引く（中身は tDraw/tDrawAdv のまま。2026-11-27）
const tFanHtml=(n,id,sm)=>`<div class="tStage2${sm?" sm":""}" id="${id}" data-n="${n}"><svg class="tCircle" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="none" stroke="#c9b3f2" stroke-width="1.4" stroke-dasharray="5 7"/><circle cx="100" cy="100" r="76" fill="none" stroke="#c9b3f2" stroke-width="1"/></svg>`+Array.from({length:n},(_,i)=>`<button type="button" class="tC2" data-i="${i}" aria-label="${i+1}枚目のカード"></button>`).join("")+`</div><div class="tBar2" data-bar="${id}"><span class="tMsg2">シャッフル中…✦</span></div>`;
const tSave=(o,quiet)=>{const ks=Object.keys(o).sort();while(ks.length>92)delete o[ks.shift()];try{localStorage.setItem(TAROT_K,JSON.stringify(o))}catch(e){}if(!quiet&&window.ktTouch&&perWho())try{window.ktTouch()}catch(e){}}; /* 引いたらシートへ（2026-12-01） */
const ZUKAN_K="yumebell_tarot_zukan";
const zGet=()=>{try{const z=JSON.parse(localStorage.getItem(ZUKAN_K)||"null");if(z&&z.c)return z}catch(e){}
  const c={};Object.values(tGet()).forEach(rc=>{if(!rc)return;c[rc.n]=(c[rc.n]||0)+1;if(rc.a)c[rc.a.n]=(c[rc.a.n]||0)+1});
  const z={c};try{localStorage.setItem(ZUKAN_K,JSON.stringify(z))}catch(e){}return z};
const zBump=n=>{try{const z=zGet();z.c[n]=(z.c[n]||0)+1;localStorage.setItem(ZUKAN_K,JSON.stringify(z))}catch(e){}};
// 🃏 アドバイスカード（補足カード）：本物と同じく、残りの21枚をまぜてもう1枚引く。正位置・逆位置もそのまま。1日1回、1枚目はそのまま（2026-11-27）
const tDrawAdv=(day,pk)=>{const o=tGet(),rc=o[day];if(!rc)return null;if(rc.a)return rc.a;const a=new Uint32Array(2);crypto.getRandomValues(a);let n=pk?pk.n:a[0]%21;if(n>=rc.n)n++;rc.a={n,r:pk?pk.r:a[1]%2};tSave(o);zBump(n);return rc.a};
const tDraw=(day,pk)=>{const o=tGet();if(o[day])return o[day];const a=new Uint32Array(2);crypto.getRandomValues(a);o[day]=pk?{n:pk.n,r:pk.r}:{n:a[0]%22,r:a[1]%2};tSave(o);zBump(o[day].n);return o[day]};
const FEARLY_K="yumebell_fearly"; // 「少し早く明日を占う」で先に占った日（2026-11-29）
const fOpened=day=>{try{return localStorage.getItem(FOPEN_K)===day||localStorage.getItem(FEARLY_K)===day}catch(e){return true}};
const tmrYmd=()=>{const d=jstNow();d.setDate(d.getDate()+1);return ymd(d)};
const tCanDraw=day=>day===ymd(jstNow())||(day===tmrYmd()&&FOFF===-1); // タロットを引ける日＝きょう、または「明日を占う」中のあした
const fEarlyLock=day=>{try{return localStorage.getItem("yumebell_flock_"+day)==="calc"}catch(e){return false}}; // 前の晩に計算で占った日は、朝に占いデータが届いても同じ結果のまま
/* 1文字だけ次の行に落ちないよう、最後の3文字をくっつける（2026-11-30） */
const nob=t=>{t=String(t);const a=[...t];return a.length<6?t:a.slice(0,-3).join("")+'<span class="nb">'+a.slice(-3).join("")+"</span>"};
/* 🧸 ファーちゃんの読み解き（2026-11-30）：カード＋アドバイスカード＋その日の予定（お仕事の時間かお休みか）を、案内所のファーちゃんモード（GAS→Gemini Lite・fmGem）で2〜3文に。
   1枚目を引いたら rd1、アドバイスカードを引いたら rd2 を1回ずつ作ってタロットの記録に保存（1日最大2回）。つながらないときは今までの文のまま。シフトの名前は送らず時間だけ */
const tRdTried={};
function tReadCtx(day,rc){const C=(c,l)=>{const nm=TAROT[c.n][0],x=(c.r?TAROT_REV:TAROT_UP)[nm];return`${l}：「${nm}」の${c.r?"逆位置":"正位置"}（キーワード：${x[0]}）。意味：${String((TAROT_POS[nm]||[])[c.r?1:0]||"").slice(0,48)}`};
  const sh=(typeof SHIFTS!=="undefined"&&SHIFTS[day])||null,hm=m=>{m=((m%1440)+1440)%1440;return Math.floor(m/60)+":"+String(m%60).padStart(2,"0")};
  const dl=day===tmrYmd()?"あした":"きょう",pd=sh&&/有休|有給|特休|休暇/.test(sh.title||"");
  /* 時刻は送らず「朝から／お昼から／夕方から」だけ（読み解きは引いたときに1回だけ作るので、残業しても夜に見てもずれない言い方にする・2026-11-30 本人） */
  const st=sh&&sh.start!=null?((sh.start%1440)+1440)%1440:null;
  const plan=!sh?"予定はわからない":pd?"有休でお休みの日":sh.off?"お休みの日":st==null?"お仕事の日":`お仕事の日（${st<600?"朝から":st<840?"お昼から":"夕方から"}）`;
  return{dl,t:`【タロット】${C(rc,"1枚目")}${rc.a?"\n"+C(rc.a,"アドバイスカード"):""}${rc.th?`\n【ママが選んだテーマ】${TH_NM[rc.th]}（このテーマを中心に読み解く）`:""}\n【${dl}のママの予定】${plan}\n【守ること】お金を使うことや買い物・課金につながる言い方（好きなこと・ごほうび・欲しかった物・甘やかす・ぜいたく など）はしない。楽しみの例は、カラオケ・甘いもの・お散歩・のんびり・早めに寝る にする。この文は朝に見ても夜に見てもおかしくないように、「お疲れさま」「いまから」「これから」「◯時まで」のような、その瞬間や時刻の言い方はしないで、その日全体へのメッセージにする。`}}
/* その瞬間・時刻の言い方（朝に作った文を夜に見るとずれる）が入っていたら頼みなおす */
const T_NOW=/\d{1,2}\s*(時|:\d)|[０-９]{1,2}時|お疲れ|おつかれ|いまから|今から|さっき|今夜|今朝/;
/* 課金・出費につながる言い方が入っていたら使わない（本人のルール：「好きなこと」「ごほうび」「欲しかった物」は使わない・2026-11-30） */
/* お金の話そのものはOK。止めるのは課金・出費をすすめる言い方だけ（2026-12-02 本人：「課金誘導になりそうな設計はやめて」）。
   「買い物をひかえる」「出費を見直す」みたいな、使わない方向の言い方はNGにしない */
const T_SAVE=/(お?買い物|購入|出費|衝動買い|ムダ遣い|無駄遣い|むだづかい|使いすぎ|お金を(使|つか)うこと)(を|は|も|が)?(少し|ちょっと)?(ひかえ|控え|見直|みなお|減ら|へら|おさえ|抑え|しすぎ|ストップ|やめ|がまん|ガマン|我慢|気をつけ)/g;
const tNg=t=>T_NG.test(String(t).replace(T_SAVE,""));
window.tNg=tNg;
const T_NG=/好きな(こと|事|もの|物)|ご ?ほうび|ご褒美|欲しかった|ほしかった|欲しい物|ほしい物|買い物|買って|買おう|買う|購入|課金|ガチャ|散財|奮発|贅沢|ぜいたく|ショッピング|セール|甘やかし|お金を(使|つか)|自分へのプレゼント|サプライズ|ポチ/;
async function tReadEnsure(day){const rc=tRec(day);if(!rc||!tCanDraw(day)||typeof window.fmGem!=="function")return;
  const k=!rc.rd1?"rd1":rc.a&&!rc.rd2?"rd2":null;if(!k||tRdTried[day+k])return;tRdTried[day+k]=1;
  const c=tReadCtx(day,rc),el0=document.getElementById(k==="rd1"?"tRd1":"tRd2");if(el0)el0.classList.add("tRdWait");
  const tail="占い師らしくやさしく、決めつけすぎない言い方で。2〜3文・100〜130字。前置き・見出し・箇条書き・アプリの案内はなし。";
  const q=k==="rd1"?`1枚目のカードを、${c.dl}のママのために読み解いて。カードの絵や意味にふれながら、${c.dl}の予定に合わせた具体的なひとことを入れてね。${tail}`
    :`1枚目とアドバイスカードを組み合わせて、${c.dl}どうしたらいいかを読み解いて。アドバイスカードが逆位置なら「気をつけること」として伝えて、${c.dl}の予定に合わせた具体的なひとことを入れてね。${tail}`;
  /* NGの言い方が入っていたら、もう1回だけ頼みなおす（それでもダメなら今までの文のまま） */
  let txt="";for(let n=0;n<2;n++){let t="";try{t=await window.fmGem(n?q+"（買い物・ごほうび・課金をすすめる言い方と、時刻・「お疲れさま」「これから」は入れないで）":q,[{r:"user",t:c.t.slice(0,500)},{r:"model",t:"うん、カードとママの予定、ちゃんと見たよ。買い物やごほうびをすすめる言い方はしないね🧸"}],"tarot")}catch(e){break}
    t=String(t||"").replace(/[*#>`_]/g,"").replace(/\s*\n+\s*/g,"").trim();if(t.length>=20&&!tNg(t)&&!T_NOW.test(t)){txt=t;break}}
  const el=document.getElementById(k==="rd1"?"tRd1":"tRd2");if(el)el.classList.remove("tRdWait");
  if(!txt)return;
  if(txt.length>190){const cut=txt.slice(0,190),i=Math.max(cut.lastIndexOf("。"),cut.lastIndexOf("！"));txt=i>60?cut.slice(0,i+1):cut+"…"}
  const o=tGet();if(!o[day])return;o[day][k]=txt;tSave(o);
  if(el){el.classList.add("tRdIn");if(k==="rd1")el.innerHTML=`<b class="rdL">🧸 ファーちゃんの読み解き</b>${nob(txt)}`;else{el.classList.add("rd");el.innerHTML=`<b class="rdL">🧸 ファーちゃんの読み解き</b>${nob(txt)}`}}
  if(k==="rd1"&&o[day].a)tReadEnsure(day)}
/* 正位置・逆位置の解釈をならべて、出たほうに「きょう出たのはこっち」（rev=null は図鑑：目印なし） */
function tPosBoth(nm,rev){const P=TAROT_POS[nm],U=TAROT_UP[nm][0],R=TAROT_REV[nm][0];if(!P)return"";
  const one=(i,lab,kw)=>`<div class="tPosR${i?" r":""}${rev!=null&&!!rev===!!i?" on":""}"><b>${lab}<small>${kw}</small>${rev!=null&&!!rev===!!i?'<em>きょう出たのはこっち</em>':""}</b>${nob(P[i])}</div>`;
  return`<div class="tPosBoth">${one(0,"正位置",U)}${one(1,"逆位置",R)}</div>`}
/* 🎯 テーマを選んでから引く（2026-11-30）：おしごと・ふたり・わたし。選ばなくても引ける */
/* 🔔 タロットの音（2026-12-02）：音のファイルは使わず、その場で作る（混ぜる・えらぶ・めくる・ひらく）。
   占い動画と同じく、サイレントモードでも鳴る（2026-12-02）。オン／オフは S.tsnd（0でオフ）。人ごとの同期に入れる */
const tSnd=(()=>{let ctx=null;const on=()=>true; /* 音はいつもあり（オンオフのボタンはいらない 2026-12-02 本人） */
  const get=()=>{try{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A()}if(ctx.state==="suspended")ctx.resume().catch(()=>{})}catch(e){}return ctx};
  document.addEventListener("pointerdown",()=>{if(on())get()},{passive:true,capture:true});
  const ok=()=>{if(!(on()&&ctx&&ctx.state==="running"))return false;try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback"}catch(e){}return true}; /* 鳴らす直前だけ playback に：占い動画と同じく、サイレントモードでも鳴る（本人の希望 2026-12-02）。ambient にすると動画の音まで消えるので使わない */
  const noise=d=>{const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*d),ctx.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=ctx.createBufferSource();s.buffer=b;return s};
  const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
  const swish=(t,d,f0,f1,v)=>{const s=noise(d),f=ctx.createBiquadFilter(),g=ctx.createGain();f.type="bandpass";f.Q.value=1.1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,d*.35,v,d);s.connect(f).connect(g).connect(ctx.destination);s.start(t);s.stop(t+d+.02)};
  const tone=(t,fr,d,v)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=fr;env(g,t,.015,v,d);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d+.02)};
  return{
    shuffle(){if(!ok())return;const t=ctx.currentTime;[0,.52,1.14,1.77,2.57,3.17].forEach((s0,k)=>{for(let j=0;j<5;j++)swish(t+s0+j*.045,.07,2600,5200,.05)});},
    pick(){if(!ok())return;const t=ctx.currentTime;swish(t,.12,1500,3800,.08);tone(t+.02,1760,.25,.03)},
    flip(){if(!ok())return;swish(ctx.currentTime+.05,.2,900,2800,.12)},
    rub(){if(!ok())return;const t=ctx.currentTime;swish(t,.09,1800+Math.random()*900,4200,.04)},
    tap(){if(!ok())return;const t=ctx.currentTime;swish(t,.05,700,400,.12);tone(t,196,.12,.05)},
    spread(){if(!ok())return;const t=ctx.currentTime;for(let k=0;k<9;k++)swish(t+k*.065,.06,2400,4800,.035)},
    reveal(){if(!ok())return;const t=ctx.currentTime+.15;[1318.5,1568,1975.5,2637].forEach((f,i)=>tone(t+i*.09,f,1.1-i*.15,.045))}}})();
window.tSnd=tSnd;
let T_THEME="";const TH_NM={work:"おしごと",love:"ふたり",me:"わたし（こころとからだ）"},TH_ROW={work:1,love:0,me:4};
function tThemeHtml(){return`<div class="tTheme" role="radiogroup" aria-label="占いのテーマ"><span>気になるテーマ<small>（えらばなくてもOK）</small></span><div>${Object.keys(TH_NM).map(k=>`<button type="button" role="radio" data-th="${k}" aria-checked="${T_THEME===k}" class="${T_THEME===k?"on":""}">${{work:"💼",love:"💗",me:"🌙"}[k]} ${k==="me"?"わたし":TH_NM[k]}</button>`).join("")}</div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-th]");if(!b)return;T_THEME=T_THEME===b.dataset.th?"":b.dataset.th;document.querySelectorAll("[data-th]").forEach(x=>{const on=x.dataset.th===T_THEME;x.classList.toggle("on",on);x.setAttribute("aria-checked",on)})});
function tSheetOrder(T,th){const a=T.map((r,j)=>[...r,j]);const k=TH_ROW[th];if(k==null)return a;return[a[k],...a.filter((r,j)=>j!==k)]}
function fTarotHtml(day,flip){const rc=tRec(day),today=tCanDraw(day),tmr=day===tmrYmd(),dd=new Date(day+"T00:00:00");
  const head=`<div class="tHead"><span class="tStars">✦ ✧ ✦</span><div class="tTtl">🔮 ${tmr?"あした":today?"きょう":"この日"}のタロット占い</div><div class="tSub">${dd.getMonth()+1}/${dd.getDate()}・大アルカナ22枚から1枚</div></div>`;
  if(!rc){if(today&&fOpened(day))return head+`<div class="tPick"><div class="tPickMsg">${tmr?"あした":"きょう"}のことを、心に思いうかべてね</div>${tThemeHtml()}${tFanHtml(22,"tFan")}</div>`;
    return head+`<div class="tNone">この日はタロットを引いてないよ🧸</div>`}
  const n=rc.n,rev=!!rc.r,c=TAROT[n],nm=c[0],f=String(n).padStart(2,"0"),x=rev?TAROT_REV[nm]:TAROT_UP[nm];
  const T=[["💗","夫婦運",2],["💼","仕事運",3],["💰","金運",4],["🤝","人間関係",5],["🌙","体調",6]];
  return head+`<div class="tStage"><div class="fCard${flip===true?" rise":" flip"}${rev?" rev":""}" id="fCard"${rev?` onclick="this.classList.toggle('up')" role="button" aria-label="絵の向きを変える"`:""}><div class="fCardIn"><div class="fBack"></div><div class="fFront"><img src="tarot/${f}.webp" alt="${nm}" onerror="this.outerHTML='<span class=&quot;em&quot;>${c[1]}</span><span class=&quot;nm&quot;>${nm}</span>'"></div></div></div>${rev?`<div class="tRevNote">↻ さかさまに出たよ（逆位置）<small class="a">カードをタップすると絵の向きを直して見られるよ</small><small class="b">もう一回タップで、さかさまにもどるよ</small></div>`:""}</div>
    <div class="tName">${nm}<span class="pos${rev?" r":""}">${rev?"逆位置":"正位置"}</span></div><div class="tKw">${x[0].split("・").map(k=>`<i>${k}</i>`).join("")}</div>
    <div class="talk tTalk"><img src="fortune-teller.webp?v=20261127" alt="占い師のクマちゃん"><div class="bubble" id="tRd1">${rc.rd1?`<b class="rdL">🧸 ファーちゃんの読み解き</b>${nob(rc.rd1)}`:nob(tPick(x,1,day))}</div></div>
    <div class="tSheet"><div class="tSheetHd">✦ 「${nm}」からみた運勢${rc.th?`<span class="tThHd">テーマ：${TH_NM[rc.th].replace(/（.*）/,"")}</span>`:""}</div>${tSheetOrder(T,rc.th).map(([e,t,i,j])=>`<div class="tRow c${j}${TH_ROW[rc.th]===j?" th":""}"><span class="tRi">${e}</span><b>${t}${TH_ROW[rc.th]===j?'<em class="tThB">テーマ</em>':""}</b><p>${nob(tPick(x,i,day))}</p></div>`).join("")}</div>
    <div class="tAdvice"><div class="tTk">🍀 ${tmr?"あした":"きょう"}できること</div>${nob(tPick(x,7,day))}</div>
    <details class="tMean"><summary>📖 「${nm}」の意味（正位置・逆位置）</summary><div>${TAROT_MEAN[nm]}${tPosBoth(nm,rev)}<button type="button" class="tMeanClose" onclick="this.closest('details').open=false">とじる ▴</button></div></details>
    ${fAdvHtml(day,rc,false)}`+(setTimeout(()=>tReadEnsure(day),900),"")}
function fAdvHtml(day,rc,anim){const today=tCanDraw(day);
  if(!rc.a){if(!today)return"";return`<div class="fAdv"><div class="fAdvHead">🃏 アドバイスカード</div><div class="fAdvNote">1枚目の意味をもっと知りたいときに、残りの21枚からもう1枚えらんでね。「どうしたらいい？」のヒントになるカードだよ（1日1回）</div>${tFanHtml(21,"tAdvFan",1)}</div>`}
  const m=TAROT[rc.n][0],mk=(rc.r?TAROT_REV:TAROT_UP)[m][0],a=rc.a,nm=TAROT[a.n][0],x=(a.r?TAROT_REV:TAROT_UP)[nm],f=String(a.n).padStart(2,"0");
  const sum=a.r?`「${nm}」の逆位置〈${x[0]}〉にならないよう気をつけると、1枚目の「${m}」〈${mk}〉をうまく乗りこえられるよ`:`1枚目の「${m}」〈${mk}〉に、「${nm}」の〈${x[0]}〉で向き合ってみよう`;
  return`<div class="fAdv"><div class="fAdvHead">🃏 アドバイスカード</div><div class="fAdvRow"><div class="fCard sm${anim===true?"":" flip"}${a.r?" rev":""}" id="fAdvCard"${a.r?` onclick="this.classList.toggle('up')" role="button" aria-label="絵の向きを変える"`:""}><div class="fCardIn"><div class="fBack"></div><div class="fFront"><img src="tarot/${f}.webp" alt="${nm}"></div></div></div>
    <div class="fTarotTxt"><b>${nm}</b><span class="pos${a.r?" r":""}">${a.r?"逆位置":"正位置"}</span><div class="kw">${x[0]}</div></div></div>
    <div class="fAdvSum${rc.rd2?" rd":""}" id="tRd2">${rc.rd2?`<b class="rdL">🧸 ファーちゃんの読み解き</b>${nob(rc.rd2)}`:"💡 "+nob(sum)}</div><div class="fAdvTip"><b>🍀 このカードからのヒント</b>${nob(tPick(x,7,day,"adv"))}</div><details class="tMean tAdvMean"><summary>📖 「${nm}」の${a.r?"逆位置":"正位置"}の意味</summary><div>${nob(TAROT_POS[nm][a.r?1:0])}</div></details></div>`}
function tMotes(host){if(!host)return;for(let j=0;j<10;j++){const s=document.createElement("span");s.className="tMote";const sz=4+Math.random()*5;s.style.width=s.style.height=sz+"px";s.style.left=(38+Math.random()*24)+"%";s.style.top="44%";s.style.animationDelay=(Math.random()*.5)+"s";host.appendChild(s);setTimeout(()=>s.remove(),2900)}}
/* 🃏 引く演出（2026-12-02 作り直し・本人と決めた流れ）：
   布の真ん中に裏向きの山 → 自分で指で混ぜる（おまかせも）→ 「とん」とそろって3つの山に分ける → ピンときた山をタップ（じっくりタロットと同じ・2026-12-02 本人）
   → その山のいちばん上のカードがカーブで真ん中へ（画面は作りなおさずFLIP）・ほかは山にもどって消える → 光りながら待つ → タップでめくる（逆位置は半回転）
   → 光が広がる → 名前→札→キーワード→読み解きの順にふわっと。混ぜる以外は5〜6秒。transformとopacityだけ。へらす設定は短い版 */
const T_RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function tSaveDraw(id,day,pk){
  if(id==="tFan"){tDraw(day,pk);if(T_THEME){const o=tGet();if(o[day]){o[day].th=T_THEME;tSave(o)}}}
  else{if(!tRec(day))return false;tDrawAdv(day,pk)}
  fTarotHist();fZukan();fTMiniSet(day);return true}
/* 🃏 カードは混ぜたときに並び順と向きが決まる。えらんだ山のいちばん上の1枚がそのまま結果になる（2026-12-02 本人：どれをタップしても同じ、をやめる） */
function tDeck(n){const a=new Uint32Array(n*2);crypto.getRandomValues(a);const d=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=a[i]%(i+1);[d[i],d[j]]=[d[j],d[i]]}return d.map((v,i)=>({n:v,r:a[n+i]%2}))}
function tStageInit(st){if(!st||st.dataset.init)return;st.dataset.init="1";
  const id=st.id,n=+st.dataset.n,cards=[...st.querySelectorAll(".tC2")],bar=document.querySelector(`[data-bar="${id}"]`),ft=document.getElementById("fTarot");
  const RM=T_RM(),S2={mode:"mix",pick:-1,mix:0},deck=tDeck(n);st._deck=deck;
    const pileT=i=>`translate(${(-i*.35).toFixed(2)}px,${(-20-i*.45).toFixed(2)}px)`; /* 布の真ん中に、少しずつずれた山 */
  const setBar=h=>{if(bar)bar.innerHTML=h};
  const msg=t=>setBar(`<span class="tMsg2">${t}</span>`);
  /* 1. 山 */
  cards.forEach((c,i)=>{c.getAnimations().forEach(a=>a.cancel());c.style.transformOrigin="50% 50%";c.style.transition="none";c.style.opacity="1";c.style.transform=pileT(i);c.style.zIndex=""});
  st.classList.add("mix");st.style.touchAction="none";
  setBar(`<div class="tMixUi"><span class="tMsg2">山を指でぐるぐるなでて、混ぜてね</span><div class="spMix"><i></i></div><button type="button" class="tAuto">おまかせで混ぜる</button></div>`);
  const bf=bar&&bar.querySelector(".spMix i");
  /* 2. 自分で混ぜる（じっくりタロットの spDeck と同じ手ざわり） */
  let last=null,raf=0,lastSnd=0;
  const jig=()=>{if(RM)return;for(let k=0;k<6;k++){const c=cards[Math.floor(Math.random()*n)];c.style.transition="transform .24s ease-out";
    c.style.transform=`translate(${(Math.random()*56-28).toFixed(0)}px,${(Math.random()*20-30).toFixed(0)}px) rotate(${(Math.random()*36-18).toFixed(0)}deg)`;c.style.zIndex=String(1+Math.floor(Math.random()*n))}};
  const add=v=>{if(S2.mode!=="mix")return;S2.mix=Math.min(1,S2.mix+v);if(bf)bf.style.width=(S2.mix*100).toFixed(0)+"%";
    const now=performance.now();if(now-lastSnd>160){lastSnd=now;tSnd.rub()}
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(S2.mode==="mix")jig()});
    if(S2.mix>=1)gather()};
  const au=bar&&bar.querySelector(".tAuto");
  if(au)au.onclick=()=>{au.disabled=true;if(RM){add(1);return}let k=0;const tm=setInterval(()=>{add(.06);if(++k>24||S2.mode!=="mix")clearInterval(tm)},100)};
  /* 3. 「とん」とそろって、3つの山に分ける（じっくりタロットと同じ流れ） */
  const G=(st.classList.contains("sm")?46:58)+24;
  const pileOf=i=>i%3;
  const pile3T=(i,up)=>{const p=pileOf(i),k=Math.floor(i/3);return `translate(${((p-1)*G-k*1.1).toFixed(2)}px,${(-14-k*1.5-(up?16:0)).toFixed(2)}px)`};
  const topOf=p=>{let t=-1;for(let i=0;i<n;i++)if(pileOf(i)===p)t=i;return t}; /* あとに並ぶカードほど上に重なるので、いちばん大きい番号が山のいちばん上 */
  const gather=()=>{S2.mode="gather";st.style.touchAction="pan-y";st.classList.remove("mix");msg("よく混ざったよ✦");
    cards.forEach((c,i)=>{c.style.transition=RM?"none":`transform .34s cubic-bezier(.4,0,.3,1) ${i*6}ms`;c.style.transform=pileT(i);c.style.zIndex=""});
    setTimeout(()=>{tSnd.tap();
      if(!RM)st.animate([{transform:"none"},{transform:"translateY(5px) scale(.985)"},{transform:"none"}],{duration:200,easing:"ease-out"});
      setTimeout(()=>{if(!RM)tSnd.spread();
        cards.forEach((c,i)=>{c.style.transition=RM?"none":`transform .5s cubic-bezier(.3,1.2,.5,1) ${pileOf(i)*90+Math.floor(i/3)*12}ms`;c.style.transform=pile3T(i)});
        setTimeout(idle,RM?0:700)},RM?0:260)},RM?0:480)};
  const idle=()=>{S2.mode="idle";cards.forEach(c=>{c.style.transition="transform .4s cubic-bezier(.3,1.2,.5,1), opacity .4s"});msg("山を3つに分けたよ。<br>ピンときた山をタップしてね")};
  st.addEventListener("pointerdown",e=>{if(S2.mode==="mix"){last=[e.clientX,e.clientY];try{st.setPointerCapture(e.pointerId)}catch(x){}}});
  st.addEventListener("pointermove",e=>{if(S2.mode!=="mix"||!last)return;const dx=e.clientX-last[0],dy=e.clientY-last[1];last=[e.clientX,e.clientY];add(Math.hypot(dx,dy)/1100)});
  ["pointerup","pointercancel"].forEach(t=>st.addEventListener(t,()=>{last=null}));
  /* 4. ピンときた山をタップ → その山が浮いて、ほかはうすくなる → いちばん上の1枚に決まる */
  st.addEventListener("click",e=>{if(S2.mode!=="idle")return;
    const r0=st.getBoundingClientRect();if(e.clientY<r0.top||e.clientY>r0.bottom)return;
    const x=e.clientX-(r0.left+r0.width/2);if(Math.abs(x)>G*1.5+30)return;
    const p=x<-G/2?0:x>G/2?2:1,top=topOf(p),day=ft.dataset.day;if(top<0||!tCanDraw(day))return;
    S2.mode="done";S2.pick=top;tSnd.pick();
    cards.forEach((c,i)=>{if(pileOf(i)===p){c.style.transform=pile3T(i,true)}else c.style.opacity=".3"});
    cards[top].classList.add("pick");
    msg("えらんだ山の、いちばん上のカードにするね✦");
    setTimeout(()=>{if(!tSaveDraw(id,day,deck[top]))return;fly(cards[top],day)},RM?0:900)});
  /* 5. えらんだカードがカーブで真ん中へ（FLIP）、ほかは山にもどって消える → 6. 光りながら待つ */
  const fly=(c,day)=>{const adv=id!=="tFan",rc=tRec(day),cd=adv?rc.a:rc,nm=TAROT[cd.n][0],f=String(cd.n).padStart(2,"0");
    setBar(`<span class="tMsg2">&nbsp;</span>`);
    const v=document.createElement("div");v.className="tRv";v.tabIndex=0;v.setAttribute("role","button");v.setAttribute("aria-label","カードをタップしてめくる");
    v.innerHTML=`<i class="tRvGlow"></i><div class="fCard"><div class="fCardIn"><div class="fBack"></div><div class="fFront"><img src="tarot/${f}.webp" alt="${nm}"></div></div></div><i class="tRvBurst"></i>`;
    st.appendChild(v);
    const cr=c.getBoundingClientRect(),vr=v.getBoundingClientRect();
    const dx=cr.left+cr.width/2-(vr.left+vr.width/2),dy=cr.top+cr.height/2-(vr.top+vr.height/2),sx=c.offsetWidth/v.offsetWidth,sy=c.offsetHeight/v.offsetHeight,a=0;
    c.style.transition="none";c.style.opacity="0";
    cards.forEach((x,i)=>{if(x===c)return;x.style.transition=RM?"none":`transform .5s cubic-bezier(.4,0,.3,1) ${(n-i)*10}ms, opacity .4s ${200+(n-i)*10}ms`;x.style.transform=pileT(i);x.style.opacity="0"});
    if(!RM){tSnd.pick();v.animate([
      {transform:`translate(${dx}px,${dy}px) rotate(${a}deg) scale(${sx},${sy})`,easing:"cubic-bezier(.3,0,.6,1)"},
      {transform:`translate(${(dx*.4).toFixed(1)}px,${(Math.min(dy,0)*.5-44).toFixed(1)}px) rotate(${(a*.3).toFixed(1)}deg) scale(${((sx+1)/2*.92).toFixed(3)},${((sy+1)/2*.92).toFixed(3)})`,offset:.5,easing:"cubic-bezier(.3,0,.2,1)"},
      {transform:"none"}],{duration:820})}
    setTimeout(()=>{v.classList.add("wait");msg("光っているカードをタップして、めくってね")},RM?0:840);
    const go=()=>{if(v.dataset.o)return;v.dataset.o="1";open(v,day,adv,!!cd.r)};
    v.addEventListener("click",go);v.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})};
  /* 7. めくると光が広がる（逆位置はめくりながら半回転）→ 8. 結果がふわっと */
  const open=(v,day,adv,rev)=>{const card=v.querySelector(".fCard");v.classList.remove("wait");msg("&nbsp;");
    card.classList.add("go","flip");v.classList.add("burst");tSnd.flip();setTimeout(()=>tSnd.reveal(),420);
    if(rev&&!RM)card.animate([{transform:"rotate(0)"},{transform:"rotate(180deg)"}],{duration:1150,easing:"cubic-bezier(.3,.1,.2,1)",fill:"forwards"});
    else if(rev)card.querySelector("img").style.transform="rotate(180deg)";
    if(!RM)setTimeout(()=>tMotes(st),420);
    setTimeout(()=>{const r0=card.getBoundingClientRect();let host;
      if(!adv){ft.innerHTML=fTarotHtml(day,"in");host=ft}
      else{const box=st.closest(".fAdv");if(!box)return;box.outerHTML=fAdvHtml(day,tRec(day),"in");host=ft.querySelector(".fAdv");setTimeout(()=>tReadEnsure(day),1600)}
      if(!host||RM)return;host.classList.add("tIn");setTimeout(()=>host.classList.remove("tIn"),3600);
      const nc=document.getElementById(adv?"fAdvCard":"fCard");if(!nc)return;const r1=nc.getBoundingClientRect();if(!r1.width)return;
      nc.animate([{transform:`translate(${(r0.left+r0.width/2-r1.left-r1.width/2).toFixed(1)}px,${(r0.top+r0.height/2-r1.top-r1.height/2).toFixed(1)}px) scale(${(r0.width/r1.width).toFixed(3)},${(r0.height/r1.height).toFixed(3)})`},{transform:"none"}],{duration:560,easing:"cubic-bezier(.3,0,.2,1)"})},RM?350:1500)};
}
new MutationObserver(()=>{document.querySelectorAll(".tStage2:not([data-init])").forEach(tStageInit)}).observe(document.getElementById("fTarot"),{childList:true,subtree:true});
document.querySelectorAll(".tStage2").forEach(tStageInit);
let FZ_SEL=null;
function fZukan(){const box=document.getElementById("fZukan");if(!box)return;const z=zGet(),owned=Object.keys(z.c).length;
  const cells=TAROT.map((c,i)=>{const cnt=z.c[i]||0,f=String(i).padStart(2,"0");
    return cnt?`<button type="button" class="fzC" data-fz="${i}"><img src="tarot/${f}.webp" alt="${c[0]}" loading="lazy">${cnt>1?`<span class="fzCnt">×${cnt}</span>`:""}<div class="fzN">${c[0]}</div></button>`
    :`<span class="fzC off"><img src="tarot/${f}.webp" alt="" loading="lazy"><div class="fzN">？？？</div></span>`}).join("");
  let det="";
  if(FZ_SEL!=null&&z.c[FZ_SEL]){const nm=TAROT[FZ_SEL][0];
    det=`<div class="fzDet"><b>${nm}</b>（これまでに${z.c[FZ_SEL]}回出たよ）<br>${TAROT_MEAN[nm]}${tPosBoth(nm,null)}</div>`}
  box.innerHTML=(owned>=22?`<div class="fzDone"><img src="fortune-happy.webp" alt=""><div><b>🎉 22枚コンプリート！</b>大アルカナぜんぶのカードに出会えたよ。毎日いっしょに占ってくれてありがとう🧸</div></div>`:"")+`<div class="fzTtl">📖 タロット図鑑<span>集まったカード ${owned} / 22${owned<22?`・あと${22-owned}枚`:""}</span></div><div class="fzGrid">${cells}</div>${det}<div class="thNote">引いたカードがここに集まるよ。まだ出ていないカードは影だけ見えるよ🧸</div>`}
document.getElementById("fZukan").addEventListener("click",e=>{const c=e.target.closest("[data-fz]");if(!c)return;const i=+c.dataset.fz;FZ_SEL=FZ_SEL===i?null:i;fZukan()});
async function fShare(){const btn=document.getElementById("fShareBtn");if(!btn||btn.dataset.busy)return;btn.dataset.busy="1";const old=btn.textContent;btn.textContent="作ってるよ…✦";
  try{
    const now=jstNow();now.setDate(now.getDate()-FOFF);const day=ymd(now),fo=fFortOf(day),rc=tRec(day);
    const cv=document.createElement("canvas");cv.width=640;cv.height=880;const g=cv.getContext("2d");
    const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)};
    const gr=g.createLinearGradient(0,0,0,880);gr.addColorStop(0,"#241d4d");gr.addColorStop(.6,"#463a7d");gr.addColorStop(1,"#7767b5");g.fillStyle=gr;g.fillRect(0,0,640,880);
    let sd=42;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
    g.fillStyle="#ffffff";for(let i=0;i<70;i++){g.globalAlpha=.25+rnd()*.6;g.beginPath();g.arc(rnd()*640,rnd()*880,rnd()*1.6+.6,0,7);g.fill()}g.globalAlpha=1;
    const load=src2=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src2});
    g.textAlign="center";g.fillStyle="#fff";g.font="800 34px 'Hiragino Maru Gothic ProN',sans-serif";
    g.fillText("🔮 ファーちゃんの占いの館",320,74);
    g.font="600 21px sans-serif";g.fillStyle="#d9cdf8";
    g.fillText(`${now.getFullYear()}/${now.getMonth()+1}/${now.getDate()}（${"日月火水木金土"[now.getDay()]}）・${S.sign}`,320,112);
    g.beginPath();g.arc(150,238,84,0,7);const bg2=g.createRadialGradient(118,206,10,150,238,90);bg2.addColorStop(0,"#fff8e1");bg2.addColorStop(.6,"#ffe9a8");bg2.addColorStop(1,"#f7cf5f");g.fillStyle=bg2;g.fill();g.lineWidth=5;g.strokeStyle="#e9b949";g.stroke();
    g.fillStyle="#97792c";g.font="700 15px sans-serif";g.fillText("12星座中",150,196);
    g.fillStyle="#6b4e12";g.font="800 74px sans-serif";g.fillText(fo.rank+"",150,270);
    g.font="800 24px sans-serif";g.fillText("位",150,302);
    const rows=[["夫婦運",fo.stars[1]],["仕事運",fo.stars[2]],["金運",fo.stars[3]]];
    g.textAlign="left";rows.forEach((r,i)=>{const y=176+i*46;g.fillStyle="#efe9ff";g.font="700 19px sans-serif";g.fillText(r[0],276,y);
      g.fillStyle="rgba(255,255,255,.18)";rr(276,y+10,300,13,7);g.fill();
      g.fillStyle="#ffd968";rr(276,y+10,Math.max(13,300*r[1]/5),13,7);g.fill();
      g.fillStyle="#ffd968";g.font="15px sans-serif";g.fillText("★".repeat(r[1])+"☆".repeat(5-r[1]),478,y)});
    g.textAlign="center";g.fillStyle="#fff";g.font="800 25px sans-serif";
    let lines=[],cur="";for(const ch of fo.head){if(g.measureText(cur+ch).width>540){lines.push(cur);cur=ch}else cur+=ch}if(cur)lines.push(cur);
    lines=lines.slice(0,3);lines.forEach((l,i)=>g.fillText(l,320,398+i*36));
    const ly=398+lines.length*36+14;
    g.font="600 20px sans-serif";g.fillStyle="#e8dffc";
    g.fillText(`🎨 ラッキーカラー：${fo.col}`,320,ly);
    g.fillText(`🎀 ラッキーアイテム：${fo.item}`,320,ly+34);
    if(rc){const f=String(rc.n).padStart(2,"0");try{const im=await load(`tarot/${f}.webp`);const w=168,h=252,x=236,y=566;
      g.save();if(rc.r){g.translate(x+w/2,y+h/2);g.rotate(Math.PI);g.translate(-(x+w/2),-(y+h/2))}
      g.drawImage(im,x,y,w,h);g.restore();
      g.fillStyle="#fff";g.font="800 22px sans-serif";g.fillText(`${TAROT[rc.n][0]}（${rc.r?"逆位置":"正位置"}）`,320,852)}catch(e){}}
    else{g.font="600 20px sans-serif";g.fillStyle="#d9cdf8";g.fillText("タロットはまだ引いてない日",320,660)}
    try{const im=await load("fortune-teller.webp?v=20261127");g.drawImage(im,24,748,100,100)}catch(e){}
    g.textAlign="right";g.fillStyle="rgba(255,255,255,.65)";g.font="600 15px sans-serif";g.fillText("ゆめいろ手帳",616,868);g.textAlign="left";
    const blob=await new Promise(r=>cv.toBlob(r,"image/png"));
    const file=new File([blob],`uranai-${day}.png`,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  }catch(e){}
  delete btn.dataset.busy;btn.textContent=old}
document.getElementById("fShareBtn").addEventListener("click",fShare);
let TH_M=null,TH_SEL=null;
function fFortOf(day){const jg=!fEarlyLock(day)&&FORT&&FORT.jugem&&FORT.jugem[day]&&FORT.jugem[day][S.sign];
  if(jg)return{rank:+jg.rank,stars:[+jg.total||0,+jg.love||0,+jg.job||0,+jg.money||0],head:esc(jg.content),col:esc(jg.color),item:esc(jg.item)};
  const {L,all,rank,s}=fRank(day),el=((L.moon-L.sun)%360+360)%360,lday=Math.floor(el/12)%30,_st=fRank(day).st,stT=_st.total,col=SIGN_COL[Math.floor(L.moon/30)];
  return{rank,stars:[stT,_st.love,_st.work,_st.money],head:FHEAD[all[s].hM-1][tierOf(stT)][lday%4],col:col[0],item:FITEM2[Math.floor(L.moon/3)%120]}}
function fTarotHist(){const box=document.getElementById("fTarotHist");if(!box)return;const o=tGet(),today=ymd(jstNow());
  if(!TH_M)TH_M=today.slice(0,7);
  const Y=+TH_M.slice(0,4),M=+TH_M.slice(5,7),startDow=new Date(Y,M-1,1).getDay(),days=new Date(Y,M,0).getDate(),keys=Object.keys(o).sort();
  const canPrev=TH_M>"2026-09",canNext=TH_M<today.slice(0,7);
  let cells="";for(let i=0;i<startDow;i++)cells+=`<span class="thC e"></span>`;
  for(let d=1;d<=days;d++){const day=TH_M+"-"+String(d).padStart(2,"0"),rc=o[day],past=day<=today;
    const inner=`<small>${d}</small>${rc?`<span class="thE${rc.r?" rev":""}">${TAROT[rc.n][1]}</span>`:`<span class="thE no">・</span>`}${past?`<span class="thR">${fFortOf(day).rank}位</span>`:""}${window.spHas&&window.spHas(day)?`<span class="thSp" title="じっくりタロット">✦</span>`:""}`;
    cells+=past?`<button type="button" class="thC has${day===today?" today":""}${day===TH_SEL?" sel":""}" data-thd="${day}">${inner}</button>`:`<span class="thC${day===today?" today":""}">${inner}</span>`}
  let det="";
  if(TH_SEL&&TH_SEL<=today){const fo=fFortOf(TH_SEL),rc=o[TH_SEL],dd=new Date(TH_SEL+"T00:00:00");
    const stars=[["夫婦運",fo.stars[1]],["仕事運",fo.stars[2]],["金運",fo.stars[3]]].map(([k,v])=>`<div><div class="k">${k}</div><div class="v">${star(Math.max(0,Math.min(5,v)))}</div></div>`).join("");
    let th="";
    if(rc){const nm=TAROT[rc.n][0],x=rc.r?TAROT_REV[nm]:TAROT_UP[nm],f=String(rc.n).padStart(2,"0");
      th=`<div class="thTRow"><img src="tarot/${f}.webp" alt="${nm}" onerror="this.outerHTML='<span class=&quot;thDetE&quot;>${TAROT[rc.n][1]}</span>'"><div class="thDetT"><b>${nm}</b> <span class="pos${rc.r?" r":""}">${rc.r?"逆位置":"正位置"}</span><div class="thDetKw">${x[0]}</div><div class="thDetAdv">🍀 ${tPick(x,7,TH_SEL)}</div>${rc.a?`<div class="thDetA">🃏 アドバイスカード：${TAROT[rc.a.n][0]}（${rc.a.r?"逆位置":"正位置"}）〈${(rc.a.r?TAROT_REV:TAROT_UP)[TAROT[rc.a.n][0]][0]}〉</div>`:""}</div></div>`}
    else th=`<div class="thNone">この日はタロットを引いてないよ🧸</div>`;
    det=`<div class="thDet"><div class="thDetD">${dd.getMonth()+1}/${dd.getDate()}（${"日月火水木金土"[dd.getDay()]}）の記録</div><div class="thF"><span class="thRk">${fo.rank}位</span><span class="thOf"> / 12星座（${S.sign}）</span><div class="fort thFort">${stars}</div><div class="thHead2">${fo.head}</div><div class="thLuck">🎨 ラッキーカラー：${fo.col}　🎀 ラッキーアイテム：${fo.item}</div></div>${th}${window.spHistHtml?window.spHistHtml(TH_SEL):""}</div>`}
  box.innerHTML=`<div class="thHead"><button type="button" class="thNav" data-thm="-1" aria-label="前の月"${canPrev?"":" disabled"}>‹</button><div class="thTtl">📖 これまでの占い<span>${Y}年${M}月</span></div><button type="button" class="thNav" data-thm="1" aria-label="次の月"${canNext?"":" disabled"}>›</button></div><div class="thDow">${["日","月","火","水","木","金","土"].map((w,i)=>`<span class="${i===0?"sun":i===6?"sat":""}">${w}</span>`).join("")}</div><div class="thGrid">${cells}</div>${det}<div class="thNote">星占いの順位と、引いたタロットが見返せるよ。タロットは端末に約3か月分たまるよ。絵文字が逆さまなのは逆位置のカード🧸</div>`}
document.getElementById("fTarotHist").addEventListener("click",e=>{const nv=e.target.closest("[data-thm]");if(nv){if(nv.disabled)return;const d=new Date(+TH_M.slice(0,4),+TH_M.slice(5,7)-1+ +nv.dataset.thm,1);TH_M=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");TH_SEL=null;fTarotHist();return}
  const c=e.target.closest("[data-thd]");if(c){TH_SEL=TH_SEL===c.dataset.thd?null:c.dataset.thd;fTarotHist()}});
function fGateUpd(day){const today=FOFF===0||FOFF===-1,open=!today||fOpened(day),busy=document.getElementById("fAnim").style.display!=="none";
  if(busy)return;{const gt=document.querySelector("#fGate .fGateTxt");if(gt)gt.innerHTML=FOFF===-1?"あしたの占い、ひと足先に見てみよっか🧸<br>あしたの星占いとタロットを占ってあげるね。おやすみ前にどうぞ🌙":"きょうはまだ占ってないよ🧸<br>星占いとタロットで、ファーちゃんが占ってあげるね"}
  document.getElementById("fGate").style.display=open?"none":"";document.getElementById("fBody").style.display=open?"":"none"}
function fPlay(){const n0=jstNow();n0.setDate(n0.getDate()-FOFF);const day=ymd(n0),off=FOFF;const g=document.getElementById("fGate"),a=document.getElementById("fAnim"),t=document.getElementById("fAnimTxt"),v=document.getElementById("fVid"),css=document.getElementById("fBallCss"),bar=document.getElementById("fGaugeBar");
  g.style.display="none";document.getElementById("fBody").style.display="none";a.style.display="";bar.style.width="0%";try{document.getElementById("navFortune").scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}
  const L=["ふむふむ…","星のうごきを読んでるよ…","カードをまぜまぜ…","見えてきたよ…！"];let done=false,cap=0,tk=0;t.textContent=L[0];
  // ゲージと文字は、動画の再生位置（currentTime）に合わせて進める。読みこみで止まっている間は止まったまま（2026-11-27）
  const gb=document.getElementById("fGBear"),gp=document.getElementById("fGPct");gb.src="face-talk.webp";
  const hopT=setInterval(()=>{if(!done)gb.classList.toggle("hop")},260);
  const show=r=>{r=Math.max(0,Math.min(1,r));const pc=Math.round(r*100);bar.style.width=pc+"%";gb.style.left=`calc(${pc}% - 18px)`;gp.textContent=pc+"%";t.textContent=r>=.999?"できたよ！🧸✨":L[Math.min(L.length-1,Math.floor(r*L.length))]};
  const fin=skip=>{if(done)return;done=true;clearTimeout(cap);clearInterval(tk);try{v.pause()}catch(e){}v.onended=v.ontimeupdate=v.onerror=v.onwaiting=v.onplaying=null;show(1);clearInterval(hopT);gb.classList.remove("hop");gb.src="face-yay.webp";
    // 100%になったら、すぐ切りかえずに少し余韻（とばしたときは短め）
    setTimeout(()=>{if(off===0){try{localStorage.setItem(FOPEN_K,day)}catch(e){}}else if(off===-1){try{localStorage.setItem(FEARLY_K,day);const jg0=FORT&&FORT.jugem&&FORT.jugem[day]&&FORT.jugem[day][S.sign];if(!jg0)localStorage.setItem("yumebell_flock_"+day,"calc")}catch(e){}} /* タロットはこのあと自分で1枚えらぶ */a.style.display="none";FOFF=off;renderFortune();setTimeout(fRankPop,120);
    const b=document.getElementById("fBody");b.classList.remove("fShow");void b.offsetWidth;b.classList.add("fShow");
    document.getElementById("fTarot").innerHTML=fTarotHtml(day,false);document.getElementById("fTarot").dataset.day=day /* 同じ日の2回目は演出なし（2026-12-02） */},skip===true?500:1800)};
  // もしものときの保険：動画が動かないまま止まっていたら、最後に動いてから20秒で結果へ
  const guard=()=>{clearTimeout(cap);cap=setTimeout(fin,20000)};
  const fallback=()=>{if(done)return;v.style.display="none";css.style.display="";clearTimeout(cap);const t0=Date.now(),D=3300;clearInterval(tk);
    tk=setInterval(()=>{const r=(Date.now()-t0)/D;show(r);if(r>=1)fin()},100)};
  v.style.display="";css.style.display="none";show(0);
  v.ontimeupdate=()=>{if(v.duration)show(v.currentTime/v.duration);guard()};v.onplaying=guard;v.onwaiting=guard;v.onended=()=>fin();v.onerror=fallback;
  try{v.currentTime=0}catch(e){}guard();
  const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(fallback)});
  document.getElementById("fSkip").onclick=()=>fin(true)}
document.getElementById("fGo").onclick=fPlay;document.getElementById("fAgain").onclick=fPlay;
/* 寝る前のおやくそく（2026-11-30 本人）：フライングで占ったら、そのまま寝る */
document.getElementById("fEarly").onclick=async()=>{if(!await yuAsk("ほんとうに寝る前に占う？🌙\nあしたの占いを見たら、\nそのままおふとんに入って寝るって\nファーちゃんとやくそくできる？🧸","やくそくする！",false,"まだ起きてる"))return;FOFF=-1;renderFortune();try{document.getElementById("navFortune").scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}};
document.getElementById("fEarlyBack").onclick=()=>{FOFF=0;document.querySelectorAll("#fDay button").forEach(x=>x.classList.toggle("on",x.dataset.v==="0"));renderFortune()};
let FV_SIGN=null;
function moonSvg(el){const r=15,cx=17,cy=17,rx=Math.max(.6,r*Math.abs(Math.cos(el*Math.PI/180))),wax=el<180,cs=Math.cos(el*Math.PI/180)>0,sw=(wax!==cs)?1:0,outer=wax?1:0,pd=`M ${cx} ${cy-r} A ${r} ${r} 0 0 ${outer} ${cx} ${cy+r} A ${rx} ${r} 0 0 ${sw} ${cx} ${cy-r} Z`;
  /* 月は実際の欠け方＋クレーターの陰影（2026-11-30） */
  return `<svg width="34" height="34" viewBox="0 0 34 34"><defs><radialGradient id="fMg" cx="40%" cy="36%" r="70%"><stop offset="0" stop-color="#fffbf0"/><stop offset=".65" stop-color="#f6e7c3"/><stop offset="1" stop-color="#e2cd9b"/></radialGradient><clipPath id="fMc"><path d="${pd}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="#2c275a" stroke="rgba(255,255,255,.14)" stroke-width=".6"/><path d="${pd}" fill="url(#fMg)"/><g clip-path="url(#fMc)" fill="#cdb88a" fill-opacity=".5"><circle cx="11.5" cy="12.5" r="2.7"/><circle cx="20.5" cy="21" r="3.3"/><circle cx="22.5" cy="10.5" r="1.6"/><circle cx="12.5" cy="23.5" r="1.9"/><circle cx="17" cy="16" r="1"/></g></svg>`}
function fSetMoon(day){try{const {L}=fRank(day),el=((L.moon-L.sun)%360+360)%360;document.getElementById("fMoon").innerHTML=moonSvg(el);document.getElementById("fMoonAge").textContent=`月齢${(el*.08203).toFixed(1)}`}catch(e){}}
function fStarSpans(v){v=Math.max(0,Math.min(5,Math.round(v||0)));return `<span class="fbOn">${"★".repeat(v)}</span>${v<5?`<span class="fbOff">${"★".repeat(5-v)}</span>`:""}`}
/* 並びは毎日同じ（夫婦運→仕事運→金運、タロットのリーディングと同じ順）。いちばん高いものに「今日いちばん」（2026-11-30 本人：順番が変わるのがわかりにくい・総合運は順位とかぶるのでなし） */
function fBarsSet(rows){const box=document.getElementById("fBars");if(!box)return;const rs=rows.map(r=>[r[0],Math.max(0,Math.min(5,Math.round(r[1]||0)))]);const mx=Math.max(...rs.map(r=>r[1])),bi=rs.findIndex(r=>r[1]===mx);const IC={夫婦運:"💞",仕事運:"💼",金運:"🪙"};box.innerHTML=`<div class="fbSrc">✦ 星うらないの運勢</div>`;box.innerHTML+=rs.map(([k,v],i)=>`<div class="fbRow${i===bi?" best":""}${rows[i][2]?" tx":""}"><div class="fbLab"><span><i class="fbIc">${IC[k]||"✦"}</i>${k}${i===bi?'<span class="fbBest">今日いちばん</span>':""}</span><span class="fbSt">${fStarSpans(v)}</span></div><div class="fbTrack"><i style="width:${v*20}%"></i></div>${rows[i][2]?`<div class="fbTx">${rows[i][2]}</div>`:""}</div>`).join("")}
const ZGL="♈♉♊♋♌♍♎♏♐♑♒♓";var FSIGN_NOW="";
function fBadgeSet(rank,total){const b=document.getElementById("fBadge");if(!b)return;const si=Math.max(0,SIGNS.indexOf(FSIGN_NOW||""));
  /* 順位の札：タロットと同じ紺×金、うしろに星座の記号。1位は光がすべる（2026-11-30） */
  b.className="fBadge"+(rank===1?" rank1":"")+(rank<=3?" r-top":rank>=10?" r-low":"");
  b.innerHTML=`<span class="fbGl">${[...ZGL][si]}︎</span><div class="fbCap">12星座中</div><div class="fbNum">${rank}<small>位</small></div><div class="fbSub">${rank===1?"✦ さいこうの日 ✦":"今日の運勢"}</div>`}
/* 星座の線（ざっくりの形・0〜100の座標）2026-11-30 */
const ZCON=[
 [[[8,62],[38,46],[62,42],[88,54]],[[0,1],[1,2],[2,3]]],
 [[[12,14],[36,44],[50,56],[62,48],[88,20],[60,72],[78,84]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]]],
 [[[22,12],[26,46],[30,82],[58,8],[62,42],[70,84],[12,94],[84,94]],[[0,1],[1,2],[3,4],[4,5],[0,3],[2,6],[5,7]]],
 [[[50,48],[50,10],[22,86],[80,84],[64,30]],[[0,4],[4,1],[0,2],[0,3]]],
 [[[18,30],[28,16],[42,14],[48,28],[38,40],[42,62],[70,46],[90,60],[72,66]],[[0,1],[1,2],[2,3],[3,4],[4,5],[4,6],[6,7],[7,8],[8,5]]],
 [[[10,30],[32,40],[50,50],[70,44],[90,28],[56,80],[28,18]],[[0,1],[1,2],[2,3],[3,4],[2,5],[1,6]]],
 [[[50,12],[22,46],[78,46],[28,84],[74,80]],[[0,1],[0,2],[1,2],[1,3],[2,4]]],
 [[[10,18],[18,34],[12,52],[34,40],[44,52],[50,66],[56,80],[70,90],[86,84],[90,70],[80,62]],[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10]]],
 [[[22,62],[42,56],[46,38],[60,32],[74,44],[68,62],[44,74],[54,18]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[2,7],[7,3],[1,5]]],
 [[[12,28],[40,46],[70,74],[90,34],[60,28]],[[0,1],[1,2],[2,3],[3,4],[4,0]]],
 [[[10,30],[30,22],[48,38],[64,28],[50,40],[56,62],[44,76],[62,88],[80,74]],[[0,1],[1,2],[2,3],[2,4],[4,5],[5,6],[6,7],[7,8]]],
 [[[14,10],[26,6],[30,18],[34,40],[46,86],[70,64],[92,56],[84,46]],[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,6],[6,7]]]];
function fConstSet(sign){FSIGN_NOW=sign;const el=document.getElementById("fConst");if(!el)return;const c=ZCON[SIGNS.indexOf(sign)];if(!c){el.innerHTML="";return}const [P,E]=c;
  el.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">${E.map(([a,b])=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join("")}${P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3===0?2.2:1.6}"/>`).join("")}</svg>`}
/* 🃏 まとめの中の「きょうのタロット」（引いたらカード名、まだならタロットへ案内）2026-11-30 */
function fTMiniSet(day){const el=document.getElementById("fTMini");if(!el)return;const rc=tRec(day),can=tCanDraw(day),lab=day===tmrYmd()?"あした":day===ymd(jstNow())?"きょう":"この日";
  if(rc){const nm=TAROT[rc.n][0];el.innerHTML=`<button type="button" class="fTMiniB" data-tgo><img class="${rc.r?"rev":""}" src="tarot/${String(rc.n).padStart(2,"0")}.webp" alt=""><span><small>${lab}のタロット</small><b>${nm}<i>${rc.r?"逆位置":"正位置"}</i></b><em>${(rc.r?TAROT_REV:TAROT_UP)[nm][0]}</em></span><u>›</u></button>`}
  else el.innerHTML=can?`<button type="button" class="fTMiniB none" data-tgo><span class="q">🃏</span><span><small>${lab}のタロット</small><b>まだ引いてないよ</b><em>1枚えらんでみよう</em></span><u>›</u></button>`:""}
document.addEventListener("click",e=>{if(e.target.closest("[data-tgo]")){try{document.getElementById("fTarot").scrollIntoView({behavior:"smooth",block:"start"})}catch(x){}}});
/* 📖 記録は1枚のパネルにタブで（これまで／運気の波／図鑑） */
function fRecShow(k){document.querySelectorAll("#fRec [data-rec]").forEach(b=>{const on=b.dataset.rec===k;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  const M={hist:"fTarotHist",zukan:"fZukan"};for(const x in M){const el=document.getElementById(M[x]);if(el)el.hidden=x!==k}}
document.addEventListener("click",e=>{const b=e.target.closest("#fRec [data-rec]");if(b)fRecShow(b.dataset.rec)});
/* ✨ 開いたときの演出は1回だけ：順位をカウントアップして、ファーちゃんがぴょん（動きを減らす設定ならなし） */
function fRankPop(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}
  const n=document.querySelector("#fBadge .fbNum");if(!n||!n.firstChild)return;const to=parseInt(n.firstChild.textContent,10);if(!(to>0))return;
  const t0=performance.now(),D=900;const step=t=>{const k=Math.min(1,(t-t0)/D),v=Math.round(12-(12-to)*(1-Math.pow(1-k,3)));n.firstChild.textContent=v;if(k<1)requestAnimationFrame(step);else{n.firstChild.textContent=to;const b=document.getElementById("fBadge"),r=document.querySelector("#fSum .fBearRow");b&&b.classList.add("pop");r&&r.classList.add("pop");setTimeout(()=>{b&&b.classList.remove("pop");r&&r.classList.remove("pop")},900)}};requestAnimationFrame(step)}
function renderFortune(){
  const _sv=S.sign;if(FV_SIGN&&FV_SIGN!==S.sign)S.sign=FV_SIGN;
  fTarotHist();fZukan();if(window.spRender)try{window.spRender()}catch(e){}
  if(FOFF===-1&&jstNow().getHours()<22&&!fOpened(tmrYmd())){FOFF=0;document.querySelectorAll("#fDay button").forEach(x=>x.classList.toggle("on",x.dataset.v==="0"))} // 日付が変わったら きょう にもどす
  {const late=jstNow().getHours()>=22;document.getElementById("fEarly").style.display=late&&FOFF!==-1?"":"none";document.getElementById("fEarlyBar").style.display=FOFF===-1?"":"none";document.getElementById("fDay").style.display=FOFF===-1?"none":""}
  const now=jstNow();now.setDate(now.getDate()-FOFF);const day=ymd(now);fGateUpd(day);fTMiniSet(day);
  if(!document.querySelector("#fTarot .fCard,#fTarot .tStage2")||document.getElementById("fTarot").dataset.day!==day){document.getElementById("fTarot").innerHTML=fTarotHtml(day,false);document.getElementById("fTarot").dataset.day=day}const s=Math.max(0,SIGNS.indexOf(S.sign));
  document.getElementById("fTitle").textContent="🔮 ファーちゃんの占いの館";
  document.getElementById("fDate").textContent=`${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日（${"日月火水木金土"[now.getDay()]}）${FOFF===-1?"・あした":""}`;
  {const mine=!(FV_SIGN&&FV_SIGN!==_sv),si=SIGNS.indexOf(S.sign);document.getElementById("fWho").innerHTML=`<span class="gl">${[...ZGL][Math.max(0,si)]}\uFE0E</span>${S.sign}`;document.getElementById("fWhoLbl").textContent=mine?"あなたの星座":"ほかの星座を表示中"}fConstSet(S.sign);
  fSetMoon(day);
  const _vb=document.getElementById("fViewBar");
  if(FV_SIGN&&FV_SIGN!==_sv){_vb.style.display="";_vb.innerHTML=`${FV_SIGN}の運勢を表示中（あなたの星座は${_sv}のまま）<button type="button" id="fViewBack">もどす</button>`;document.getElementById("fViewBack").onclick=()=>{FV_SIGN=null;renderFortune()};document.getElementById("navFortune").classList.add("viewing")}
  else{_vb.style.display="none";document.getElementById("navFortune").classList.remove("viewing")}
  const jg=!fEarlyLock(day)&&FORT&&FORT.jugem&&FORT.jugem[day]&&FORT.jugem[day][S.sign];
  const zt=FORT&&FORT.zt&&FORT.zt[day]&&FORT.zt[day][S.sign];
  if(jg){ // 原宿占い館 塔里木 監修の占いが取れている日はそれを表示
    fBadgeSet(+jg.rank,+jg.total||0);fBarsSet([["夫婦運",+jg.love||0],["仕事運",+jg.job||0],["金運",+jg.money||0]]);fBearSet(+jg.rank,day);document.getElementById("fHead").innerHTML=`<div class="fBody">${esc(jg.content)}</div>`;document.getElementById("fLines").innerHTML="";

    document.getElementById("fLucky").innerHTML=`<span><b>ラッキーカラー</b><em class="lv">🎨 ${esc(jg.color)}</em></span><span><b>ラッキーアイテム</b><em class="lv">🎀 ${esc(jg.item)}</em></span>${honeyHtml(+jg.rank)}`;
    document.getElementById("fSky").innerHTML="";
    document.getElementById("fCredit").innerHTML=`占い：powered by <a href="https://jugemkey.jp/api/" target="_blank" rel="noopener">JugemKey</a>・【PR】<a href="https://uranai-tarim.jp/" target="_blank" rel="noopener">原宿占い館 塔里木</a>`;
    S.sign=_sv;return;
  }
  // 天体計算(その日の正午の星の位置)
  const {L,retro,all,rank,st:_st,zt:_zt}=fRank(day);
  const me=all[s];const H=HOUSE[me.hM-1];
  // 月の満ち欠け(太陽と月の角度)と、月が星座のどのあたりにいるか(デーカン)
  const el=((L.moon-L.sun)%360+360)%360;const ph=FPHASE[Math.floor(((el+22.5)%360)/45)];
  const pg=el<135?0:el<225?1:2;const dec=Math.min(2,Math.floor((L.moon%30)/10));
  const msg=(()=>{const h=me.hM-1,t=tierOf(_st.total),base=dec*3+pg,flat=FMSG[h].flat();
    // ★の数と本文の雰囲気をそろえる：★1〜2の日は「勢いのある文」、★5の日は「休む・注意の文」を出さず、同じハウスの別の文にする
    const bad=t===3?FMSG_UP:t===0?FMSG_DOWN:null;if(!bad||!bad.has(h*9+base))return flat[base];
    for(let k=1;k<9;k++){const j=(base+k)%9;if(!bad.has(h*9+j))return flat[j]}return flat[base]})();const item=FITEM[me.hM-1][dec];
  // ★の数(家族・仕事・総合)に合わせて文章の雰囲気を選ぶ
  const stM=_st.money,stT=_st.total,stL=_st.love,stW=_st.work;
  const tone=stT>=5?"星のめぐり合わせがとてもいい日。":stT<=2?"星の角度が少しきびしい日。あせらず落ち着いていこう。":"";
  const lday=Math.floor(el/12)%30,v4=lday%4;
  const dn=Math.floor(new Date(day+"T00:00:00Z").getTime()/86400000); // 日ごとに1つずつずらして、同じ組み合わせの日が続いても8日間は同じ文が出ない
  const lv=FLOVE2[tierOf(stL)][aspIdx(L.moon,L.venus)][dn%8],wk=FWORK2[tierOf(stW)][aspIdx(L.moon,L.mars)][(dn+3)%8];
  const mo=FMONEY[tierOf(stM)][aspIdx(L.moon,L.jupiter)][(dn+5)%8];const moonMsg=FMOON[lday][Math.floor(L.sun/30)%4];const item2=FITEM2[Math.floor(L.moon/3)%120];
  const col=SIGN_COL[Math.floor(L.moon/30)];
  fBadgeSet(rank,stT);fBarsSet([["夫婦運",stL,lv],["仕事運",stW,wk],["金運",stM,mo]]);fBearSet(rank,day);document.getElementById("fHead").innerHTML=`<b>${FHEAD[me.hM-1][tierOf(stT)][lday%4]}</b>${tone?`<div class="fTone">${tone}</div>`:""}<div class="fBody">${msg}</div>`;document.getElementById("fLines").innerHTML=`<div class="fMoonLn"><b>${ph[0]} 今夜の月</b>${moonMsg}<small>（${ph[1]}）</small></div>`+(retro.mercury?`<div class="fTone" style="margin-top:6px">📨 水星が逆行中。連絡や予定は<b>ていねいに確認</b>してね</div>`:"");

  document.getElementById("fLucky").innerHTML=`<span><b>ラッキーカラー</b><em class="lv"><i class="dot" style="background:${col[1]}"></i>${col[0]}</em></span><span><b>ラッキーアイテム</b><em class="lv">🎀 ${item2}</em></span>${honeyHtml(rank)}`;
  const sn=x=>SIGNS[Math.floor(x/30)];
  document.getElementById("fSky").innerHTML=`🌙 今日の星の動き：月は${sn(L.moon)}(あなたの第${me.hM}ハウス)・太陽は${sn(L.sun)}・金星は${sn(L.venus)}${retro.venus?"(逆行中)":""}・水星は${sn(L.mercury)}${retro.mercury?"(逆行中)":""}`;
  document.getElementById("fCredit").innerHTML=_zt?`順位：<a href="https://zodiactimeline.com/" target="_blank" rel="noopener">Zodiac Timeline</a> のその日の点数をもとにしたよ。夫婦運・仕事運・金運と文章は、その日の月や惑星の実際の位置から計算した西洋占星術の占いだよ`:`順位・運勢は、その日の月や惑星の実際の位置とあなたの星座との角度に、その日のめぐりを合わせて計算した西洋占星術の占いだよ`;
  S.sign=_sv;
}
function esc(x){return String(x??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c])}
(function(){const sel=document.getElementById("sSign");sel.innerHTML=SIGNS.map(x=>`<option>${x}</option>`).join("");sel.value=S.sign;sel.onchange=()=>{S.sign=sel.value;save();renderFortune()};
  renderFortune();loadFortuneData();setInterval(renderFortune,10*60000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){loadFortuneData()}})})();
// ===== おでかけ乗り換えガイド =====
const OD_ST=[["京急蒲田","京急蒲田"],["蒲田","JR蒲田"],["横浜","横浜"],["京急川崎","京急川崎"],["川崎","JR川崎"],["品川","品川"],["渋谷","渋谷"],["新宿","新宿"],["池袋","池袋"],["東京","東京"]];
const OD_NAME=Object.fromEntries(OD_ST);
const OD={};`横浜>京急蒲田=277,10;横浜##2番線~10^京急本線快特(泉岳寺行)~京急蒲田#6番線#
横浜>蒲田=253,19;横浜##4番線~19^京浜東北線快速(大宮行)~蒲田#4番線#
横浜>京急川崎=240,7;横浜##2番線~7^京急本線快特(泉岳寺行)~京急川崎#6・7番線#
横浜>川崎=253,8;横浜##7番線~8^東海道本線（東日本）(宇都宮行)~川崎#2番線#
横浜>品川=341,17;横浜##7番線~17^東海道本線（東日本）(宇都宮行)~品川#6番線#
横浜>渋谷=309,33;横浜##2番線~33^東急東横線急行(川越市行)~渋谷#5・6番線#
横浜>新宿=616,35;横浜##10番線~35^湘南新宿ライン(小金井行)~新宿#4番線#
横浜>池袋=518,41;横浜##2番線~27^東急東横線特急(森林公園行)~渋谷(乗ったまま)##~12^東京メトロ副都心線急行(森林公園行)~池袋#6番線#
横浜>東京=528,26;横浜##7番線~26^東海道本線（東日本）(宇都宮行)~東京#7番線#
京急蒲田>横浜=277,12;京急蒲田##3番線~12^京急本線特急(京急久里浜行)~横浜#1番線#
京急蒲田>蒲田=0,12;京急蒲田##~12^徒歩~蒲田##
京急蒲田>京急川崎=180,3;京急蒲田##3番線~3^京急本線特急(京急久里浜行)~京急川崎#4・5番線#
京急蒲田>川崎=180,13;京急蒲田##3番線~3^京急本線特急(京急久里浜行)~京急川崎#4・5番線#~10^徒歩~川崎##
京急蒲田>品川=228,8;京急蒲田##4番線~8^京急本線快特(印西牧の原行)~品川#2番線#
京急蒲田>渋谷=437,29;京急蒲田##4番線~8^京急本線快特(印西牧の原行)~品川#2番線#3番線~13^山手線外回り渋谷方面行~渋谷#1番線#
京急蒲田>新宿=481,36;京急蒲田##4番線~8^京急本線快特(印西牧の原行)~品川#2番線#3番線~20^山手線外回り渋谷方面行~新宿#15番線#
京急蒲田>池袋=569,44;京急蒲田##4番線~8^京急本線快特(印西牧の原行)~品川#2番線#3番線~28^山手線外回り渋谷方面行~池袋#7番線#
京急蒲田>東京=437,24;京急蒲田##4番線~8^京急本線快特(印西牧の原行)~品川#2番線#13番線~8^横須賀線(東京行)~東京#総武3番線#
蒲田>横浜=253,18;蒲田##1番線~18^京浜東北線(磯子行)~横浜#3番線#
蒲田>京急蒲田=0,12;蒲田##~12^徒歩~京急蒲田##
蒲田>京急川崎=199,14;蒲田##1番線~4^京浜東北線(磯子行)~川崎#3番線#~10^徒歩~京急川崎##
蒲田>川崎=199,4;蒲田##1番線~4^京浜東北線(磯子行)~川崎#3番線#
蒲田>品川=209,9;蒲田##4番線~9^京浜東北線(大宮行)~品川#4番線#
蒲田>渋谷=253,24;蒲田##4番線~9^京浜東北線(大宮行)~品川#4番線#3番線~13^山手線外回り渋谷方面行~渋谷#1番線#
蒲田>新宿=341,31;蒲田##4番線~9^京浜東北線(大宮行)~品川#4番線#3番線~20^山手線外回り渋谷方面行~新宿#15番線#
蒲田>池袋=440,39;蒲田##4番線~9^京浜東北線(大宮行)~品川#4番線#3番線~28^山手線外回り渋谷方面行~池袋#7番線#
蒲田>東京=253,23;蒲田##4番線~23^京浜東北線(大宮行)~東京#3番線#
京急川崎>横浜=240,8;京急川崎##4・5番線~8^京急本線特急(京急久里浜行)~横浜#1番線#
京急川崎>京急蒲田=180,3;京急川崎##6・7番線~3^京急本線特急(泉岳寺行)~京急蒲田#6番線#
京急川崎>蒲田=199,15;京急川崎##~10^徒歩~川崎##4番線~5^京浜東北線快速(南浦和行)~蒲田#4番線#
京急川崎>川崎=0,10;京急川崎##~10^徒歩~川崎##
京急川崎>品川=240,13;京急川崎##6・7番線~13^京急本線特急(泉岳寺行)~品川#2番線#
京急川崎>渋谷=341,39;京急川崎##~10^徒歩~川崎##2番線~9^東海道本線（東日本）(宇都宮行)~品川#6番線#3番線~13^山手線外回り渋谷方面行~渋谷#1番線#
京急川崎>新宿=493,40;京急川崎##6・7番線~13^京急本線特急(泉岳寺行)~品川#2番線#3番線~20^山手線外回り渋谷方面行~新宿#15番線#
京急川崎>池袋=581,48;京急川崎##6・7番線~13^京急本線特急(泉岳寺行)~品川#2番線#3番線~28^山手線外回り渋谷方面行~池袋#7番線#
京急川崎>東京=341,28;京急川崎##~10^徒歩~川崎##2番線~18^東海道本線（東日本）(宇都宮行)~東京#7番線#
川崎>横浜=253,9;川崎##1番線~9^東海道本線（東日本）(小田原行)~横浜#6番線#
川崎>京急蒲田=180,12;川崎##~10^徒歩~京急川崎##6・7番線~2^京急本線快特(泉岳寺行)~京急蒲田#6番線#
川崎>蒲田=199,5;川崎##4番線~5^京浜東北線快速(大宮行)~蒲田#4番線#
川崎>京急川崎=0,10;川崎##~10^徒歩~京急川崎##
川崎>品川=253,8;川崎##2番線~8^東海道本線（東日本）(小金井行)~品川#6番線#
川崎>渋谷=341,29;川崎##2番線~8^東海道本線（東日本）(小金井行)~品川#6番線#3番線~13^山手線外回り渋谷方面行~渋谷#1番線#
川崎>新宿=440,36;川崎##2番線~8^東海道本線（東日本）(小金井行)~品川#6番線#3番線~20^山手線外回り渋谷方面行~新宿#15番線#
川崎>池袋=528,44;川崎##2番線~8^東海道本線（東日本）(小金井行)~品川#6番線#3番線~28^山手線外回り渋谷方面行~池袋#7番線#
川崎>東京=341,18;川崎##2番線~18^東海道本線（東日本）(小金井行)~東京#7番線#
品川>横浜=341,18;品川##12番線~18^東海道本線（東日本）(熱海行)~横浜#5番線#
品川>京急蒲田=228,9;品川##1番線~9^京急本線特急(三崎口行)~京急蒲田#3番線#
品川>蒲田=209,10;品川##5番線~10^京浜東北線(磯子行)~蒲田#1番線#
品川>京急川崎=240,13;品川##1番線~13^京急本線特急(三崎口行)~京急川崎#4・5番線#
品川>川崎=253,9;品川##12番線~9^東海道本線（東日本）(熱海行)~川崎#1番線#
品川>渋谷=209,14;品川##3番線~14^山手線外回り渋谷方面行~渋谷#1番線#
品川>新宿=253,21;品川##3番線~21^山手線外回り渋谷方面行~新宿#15番線#
品川>池袋=341,29;品川##3番線~29^山手線外回り渋谷方面行~池袋#7番線#
品川>東京=209,8;品川##6番線~8^上野東京ライン(高崎行)~東京#7番線#
渋谷>横浜=309,28;渋谷##3・4番線~28^東急東横線特急(元町・中華街行)~横浜#1番線#
渋谷>京急蒲田=437,30;渋谷##2番線~15^山手線内回り品川方面行~品川#1番線#1番線~9^京急本線特急(京急久里浜行)~京急蒲田#3番線#
渋谷>蒲田=253,29;渋谷##2番線~15^山手線内回り品川方面行~品川#1番線#5番線~10^京浜東北線(磯子行)~蒲田#1番線#
渋谷>京急川崎=449,34;渋谷##2番線~15^山手線内回り品川方面行~品川#1番線#1番線~13^京急本線特急(京急久里浜行)~京急川崎#4・5番線#
渋谷>川崎=341,33;渋谷##2番線~15^山手線内回り品川方面行~品川#1番線#5番線~14^京浜東北線(磯子行)~川崎#3番線#
渋谷>品川=209,15;渋谷##2番線~15^山手線内回り品川方面行~品川#1番線#
渋谷>新宿=199,5;渋谷##3番線~5^埼京線(武蔵浦和行)~新宿#4番線#
渋谷>池袋=209,10;渋谷##3番線~10^埼京線(武蔵浦和行)~池袋#4番線#
渋谷>東京=209,21;渋谷##1・2番線~8^東京メトロ銀座線(浅草行)~赤坂見附#3番線#4番線~9^東京メトロ丸ノ内線(池袋行)~東京#2番線#
新宿>横浜=616,32;新宿##1番線~32^湘南新宿ライン快速(小田原行)~横浜#9番線#
新宿>京急蒲田=481,38;新宿##14番線~21^山手線内回り渋谷方面行~品川#1番線#1番線~11^京急本線急行(羽田空港第１・第２ターミナル行)~京急蒲田#1番線#
新宿>蒲田=341,34;新宿##14番線~21^山手線内回り渋谷方面行~品川#1番線#5番線~10^京浜東北線(蒲田行)~蒲田#2番線#
新宿>京急川崎=440,45;新宿##14番線~21^山手線内回り渋谷方面行~品川#1番線#12番線~9^東海道本線（東日本）(平塚行)~川崎#1番線#~10^徒歩~京急川崎##
新宿>川崎=440,35;新宿##14番線~21^山手線内回り渋谷方面行~品川#1番線#12番線~9^東海道本線（東日本）(平塚行)~川崎#1番線#
新宿>品川=253,21;新宿##14番線~21^山手線内回り渋谷方面行~品川#1番線#
新宿>渋谷=199,5;新宿##1番線~5^湘南新宿ライン快速(小田原行)~渋谷#4番線#
新宿>池袋=199,5;新宿##3番線~5^埼京線(大宮行)~池袋#4番線#
新宿>東京=253,14;新宿##8番線~14^中央線中央特快(東京行)~東京#2番線#
池袋>横浜=518,42;池袋##5番線~13^東京メトロ副都心線急行(元町・中華街行)~渋谷(乗ったまま)##~28^東急東横線特急(元町・中華街行)~横浜#1番線#
池袋>京急蒲田=569,45;池袋##6番線~30^山手線内回り新宿方面行~品川#1番線#1番線~10^京急本線急行(羽田空港第１・第２ターミナル行)~京急蒲田#1番線#
池袋>蒲田=440,45;池袋##6番線~30^山手線内回り新宿方面行~品川#1番線#5番線~10^京浜東北線(大船行)~蒲田#1番線#
池袋>京急川崎=528,52;池袋##6番線~30^山手線内回り新宿方面行~品川#1番線#12番線~8^東海道本線（東日本）(熱海行)~川崎#1番線#~10^徒歩~京急川崎##
池袋>川崎=528,42;池袋##6番線~30^山手線内回り新宿方面行~品川#1番線#12番線~8^東海道本線（東日本）(熱海行)~川崎#1番線#
池袋>品川=341,30;池袋##6番線~30^山手線内回り新宿方面行~品川#1番線#
池袋>渋谷=209,9;池袋##1番線~9^埼京線(りんかい線直通新木場行)~渋谷#4番線#
池袋>新宿=199,5;池袋##1番線~5^埼京線(りんかい線直通新木場行)~新宿#1番線#
池袋>東京=209,17;池袋##1・2番線~17^東京メトロ丸ノ内線(方南町行)~東京#1番線#
東京>横浜=528,30;東京##10番線~30^東海道本線（東日本）(熱海行)~横浜#6番線#
東京>京急蒲田=437,24;東京##10番線~9^東海道本線（東日本）(熱海行)~品川#12番線#1番線~10^京急本線急行(羽田空港第１・第２ターミナル行)~京急蒲田#1番線#
東京>蒲田=253,22;東京##6番線~22^京浜東北線(蒲田行)~蒲田#2番線#
東京>京急川崎=341,30;東京##10番線~20^東海道本線（東日本）(熱海行)~川崎#1番線#~10^徒歩~京急川崎##
東京>川崎=341,20;東京##10番線~20^東海道本線（東日本）(熱海行)~川崎#1番線#
東京>品川=209,8;東京##総武1番線~8^横須賀線(逗子行)~品川#15番線#
東京>渋谷=209,18;東京##1番線~8^東京メトロ丸ノ内線(荻窪行)~赤坂見附#2番線#1番線~8^東京メトロ銀座線(渋谷行)~渋谷#1・2番線#
東京>新宿=253,14;東京##1番線~14^中央線快速(高尾行)~新宿#12番線#
東京>池袋=209,17;東京##2番線~17^東京メトロ丸ノ内線(池袋行)~池袋#1・2番線#`.trim().split("\n").forEach(l=>{const [k,v]=l.split("=");const [h,legs]=v.split(";");const [ic,mins]=h.split(",").map(Number);
  OD[k]={ic,mins,parts:legs.split("~").map(p=>p.includes("^")?{min:+p.split("^")[0],line:p.split("^")[1]}:{name:p.split("#")[0],arr:p.split("#")[1],dep:p.split("#")[2]})}});
function odLine(l){if(l==="徒歩")return "🚶 徒歩";const m=l.replace("（東日本）","").match(/^(.*?)\((.*)\)$/);return m?`🚃 <b>${m[1]}</b>（例：${m[2]}）`:`🚃 <b>${l}</b>`}
function odSetLinks(){ // ジョルダンへのリンク2種(今の時刻/指定した日時)を現在の駅・日時で組み立てる
  const a=document.getElementById("odFrom").value,b=document.getElementById("odTo").value;
  const base=`https://www.jorudan.co.jp/norikae/cgi/nori.cgi?eki1=${encodeURIComponent(a)}&eki2=${encodeURIComponent(b)}`;
  document.getElementById("odWeb").href=base+`&S=${encodeURIComponent("検索")}`;
  const d=document.getElementById("odDate").value,t=document.getElementById("odTime").value;let u=base;
  if(d&&t){const dp=d.split("-"),tp=t.split(":");u+=`&Dym=${dp[0]}${dp[1]}&Ddd=${dp[2]}&Dhh=${tp[0]}&Dmn=${tp[1]}&type=d`}
  document.getElementById("odWebAt").href=u+`&S=${encodeURIComponent("検索")}`;
}
function odSetNow(){const n=jstNow();document.getElementById("odDate").value=ymd(n);document.getElementById("odTime").value=`${pad(n.getHours())}:${pad(n.getMinutes())}`}
function renderOD(){
  const a=document.getElementById("odFrom").value,b=document.getElementById("odTo").value;const el=document.getElementById("odRes");
  try{localStorage.setItem("yumebell_od",JSON.stringify([a,b]))}catch(e){}
  odSetLinks();
  if(a===b){el.innerHTML='<div class="note">出発と到着に同じ駅がえらばれてるよ🧸</div>';return}
  const r=OD[a+">"+b];if(!r){el.innerHTML='<div class="note">この区間のデータがないみたい…</div>';return}
  const tr=r.parts.filter(p=>p.line&&p.line!=="徒歩").length-1-r.parts.filter(p=>p.name&&p.name.includes("乗ったまま")).length;
  const dn=n=>{const base=n.replace("(乗ったまま)","");return (OD_NAME[base]||base.replace("/"," → "))+(n.includes("乗ったまま")?"（乗ったまま）":"")};
  /* 🎫 きっぷ（ver5.3）：地紋の紙に「京急蒲田 → 渋谷」、運賃・所要・乗換は切符の欄、下は路線図（線の色は路線ごと） */
  const lc=l=>/京急/.test(l)?"#ff7d8a":/山手/.test(l)?"#8fd16a":/京浜東北/.test(l)?"#62c3f0":/浅草/.test(l)?"#ff9db8":/東海道/.test(l)?"#ffb35c":/横須賀|総武/.test(l)?"#6f8fe0":/モノレール/.test(l)?"#4fb4c9":/銀座/.test(l)?"#ffb340":/丸ノ内/.test(l)?"#f0626e":/日比谷/.test(l)?"#b5b5ac":/東横|みなとみらい/.test(l)?"#e86b8f":/りんかい/.test(l)?"#33b5a6":/徒歩/.test(l)?"#c9bde0":"#b79cff";
  el.innerHTML=`<div class="odTicket"><div class="otkHd"><span>🎫 ゆめいろ乗車券</span><span>片道・目安</span></div><div class="otkRt"><b>${OD_NAME[a]||a}</b><i>▶</i><b>${OD_NAME[b]||b}</b></div><div class="odSum"><div><div class="k">ICカード運賃</div><div class="v">${r.ic?r.ic+"<small>円</small>":"0<small>円</small>"}</div></div><div><div class="k">所要時間(目安)</div><div class="v">${r.mins}<small>分</small></div></div><div><div class="k">乗り換え</div><div class="v">${Math.max(0,tr)}<small>回</small></div></div></div></div>
  <div class="odMapTtl">🗺️ のりかえの路線図</div><ul class="steps">${r.parts.map(p=>p.line?`<li class="leg" style="--lc:${lc(p.line)}">${odLine(p.line)} ・ 約${p.min}分</li>`:`<li class="stn">${dn(p.name)}${p.arr?` <span class="pf arr">${p.arr}着</span>`:""}${p.dep?` <span class="pf">${p.dep}発</span>`:""}</li>`).join("")}</ul>`+
  (r.ic===0?'<div class="note">歩いて移動する区間だよ(時間は目安)</div>':"");
}
(function(){const f=document.getElementById("odFrom"),t=document.getElementById("odTo");const opt=OD_ST.map(([v,n])=>`<option value="${v}">${n}</option>`).join("");f.innerHTML=opt;t.innerHTML=opt;
  let sv=["京急蒲田","渋谷"];try{const c=JSON.parse(localStorage.getItem("yumebell_od")||"null");if(c&&OD_NAME[c[0]]&&OD_NAME[c[1]])sv=c}catch(e){}
  f.value=sv[0];t.value=sv[1];f.onchange=renderOD;t.onchange=renderOD;
  document.getElementById("odSwap").onclick=()=>{const x=f.value;f.value=t.value;t.value=x;renderOD()};
  odSetNow();document.getElementById("odDate").onchange=odSetLinks;document.getElementById("odTime").onchange=odSetLinks;
  renderOD()})();
(function(){setAutoDate()})();
setTab("go");renderWx();loadWx(); // タブは常に「行き」がデフォルト(帰りは使う時だけ手動で切り替える)
// シフトCSVのイベント
document.getElementById("pDate").addEventListener("change",()=>{setManualDate();applyShiftForDate(true)});
document.getElementById("dToday").onclick=()=>{setManualDate();if(S.tab!=="go")setTab("go");document.getElementById("pDate").value=ymd(jstNow());applyShiftForDate(true)};
document.getElementById("dTomorrow").onclick=()=>{setManualDate();if(S.tab!=="go")setTab("go");const n=jstNow();n.setDate(n.getDate()+1);document.getElementById("pDate").value=ymd(n);applyShiftForDate(true)};
document.getElementById("csvFile").addEventListener("change",ev=>{
  const f=ev.target.files&&ev.target.files[0];if(!f)return;
  f.text().then(t=>{const r=importShiftCSV(t);
    if(r){renderShiftStatus(`✅ ${r.added}件読み込んだよ。`);renderCheer(true);if(pAuto)setAutoDate();applyShiftForDate(true)}
    else renderShiftStatus("⚠️ CSVからシフトが見つからなかったよ（date,title,category の形式か確認してね）");
  }).catch(()=>renderShiftStatus("⚠️ CSVを読み取れなかったよ"));
  ev.target.value="";
});
document.getElementById("csvClear").onclick=async()=>{if(!await yuAsk("読み込んだシフトを消す？（消す前に控えを残すので、復元できるよ）","消す",true))return;backupShifts();SHIFTS={};saveShifts();renderShiftStatus("シフトを消したよ");renderBackupBtn();document.getElementById("shiftInfo").innerHTML="";renderCheer(true)};
document.getElementById("csvRestore").onclick=async()=>{const b=loadShiftBackup();if(!b)return;
  const miss=Object.keys(b.data).filter(d=>!(d in SHIFTS)).length;
  if(miss&&!await yuAsk(`${b.at} に消したシフトのうち、無くなっている ${miss} 日分を足し戻す？（今あるシフトはそのまま残るよ）`,"足し戻す"))return;
  const r=restoreShifts();renderBackupBtn();
  if(r>0){renderShiftStatus(`↩️ ${r}日分を復元したよ`);if(pAuto)setAutoDate();applyShiftForDate(true);renderCheer(true)}
  else renderShiftStatus("消えた日はもう全部戻ってたよ")};
renderShiftStatus();renderBackupBtn();applyShiftForDate(true);renderCheer(true);renderBday();
setInterval(()=>{renderCheer(false);renderBday()},60000);
// ===== 下部固定ナビ =====
const navBtns=[...document.querySelectorAll("#jumpNav button")];
function navOn(id){navBtns.forEach(b=>b.classList.toggle("on",b.dataset.t===id))}
navBtns.forEach(b=>b.addEventListener("click",()=>{if(b.dataset.t==="navWx"){window.scrollTo({top:0,behavior:"smooth"});navOn("navWx");return} // 天気＝いちばん上へ（2026-11-22）
  const el=document.getElementById(b.dataset.t);if(el){el.scrollIntoView({behavior:"smooth",block:"start"});navOn(b.dataset.t)}}));
if("IntersectionObserver" in window){const order=["navWx","navFortune","navTrain","navPlan","navKintai","navCount","navOtoku","navOdekake","navSet"],alias={navCount:"navKintai",navOdekake:"navOtoku"};const seen=new Set();const io=new IntersectionObserver(es=>{es.forEach(e=>{e.isIntersecting?seen.add(e.target.id):seen.delete(e.target.id)});const cur=order.filter(id=>seen.has(id)).pop();if(cur)navOn(alias[cur]||cur)},{rootMargin:"-35% 0px -60% 0px"});order.forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)})} // 時間帯やシフトの状態が変わったときだけセリフを入れ替える
// ===== 更新ボタン・下に引っぱって更新 =====
function hardReload(){const p=document.getElementById("ptr");p.textContent="🔄 更新中…";p.style.transform="translate(-50%,12px)";setTimeout(()=>location.reload(),150)}

(function(){const p=document.getElementById("ptr");let y0=null,dy=0;const TH=80;
  addEventListener("touchstart",e=>{y0=(window.scrollY<=0&&e.touches.length===1)?e.touches[0].clientY:null;dy=0},{passive:true});
  addEventListener("touchmove",e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy<=0){p.style.transform="translate(-50%,-60px)";return}
    const v=Math.min(dy,TH*1.4);p.style.transition="none";p.style.transform=`translate(-50%,${v/1.4*0.9-48}px)`;p.textContent=dy>=TH?"🔄 はなすと更新":"⬇️ 引っぱって更新"},{passive:true});
  addEventListener("touchend",()=>{p.style.transition="";if(y0!=null&&dy>=TH)hardReload();else p.style.transform="translate(-50%,-60px)";y0=null;dy=0},{passive:true});})();
loadJMA();setInterval(loadJMA,30*60000);
if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("sw.js").catch(()=>{})}
setInterval(renderNow,1000);setInterval(renderWx,60000);setInterval(loadWx,30*60000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){loadWx();loadJMA();renderCheer(true)}});

/* 👤 人ごとのデータもスプレッドシートへ（2026-12-01 本人：アプリを消し直してもタロットの記録が消えないように。ふたりで別々に引くので人ごとに分ける）
   キーは勤怠ノートの「このiPhoneで記録する人の名前」（KT.who）。名前が空なら人ごとの同期はしない。
   人ごと：タロットの記録・カード図鑑・星座・ダークモード・ダイヤの手動切りかえ。勤怠の payload の data.per に入れる（Apps Script は data を丸ごと保存・返すので変更なし） */
const PER_K="yumebell_per";
const perGet=()=>{try{return Object.assign({su:0,sig:"",users:{}},JSON.parse(localStorage.getItem(PER_K)||"{}"))}catch(e){return{su:0,sig:"",users:{}}}};
const perPut=p=>{try{localStorage.setItem(PER_K,JSON.stringify(p))}catch(e){}};
const perWho=()=>{try{return(window.ktWho?window.ktWho():"").trim()}catch(e){return""}};
const perSet=()=>({sign:S.sign,theme:S.theme,dia:S.dia});
function perTouch(p){const g=JSON.stringify(perSet());if(g!==p.sig){if(p.sig)p.su=Date.now();p.sig=g}return p}
function perMine(p){return{tarot:tGet(),sp:window.spGet?window.spGet():{},zukan:zGet().c,set:perSet(),su:p.su||0}}
window.perForSync=()=>{const p=perTouch(perGet());perPut(p);const w=perWho(),users=Object.assign({},p.users);if(w)users[w]=perMine(p);return{users}};
window.perMerge=rp=>{let changed=false,remoteOld=false,redraw=false;const p=perTouch(perGet()),w=perWho();
  const ru=(rp&&typeof rp==="object"&&rp.users&&typeof rp.users==="object")?rp.users:{};
  for(const k in p.users)if(k!==w&&!ru[k])remoteOld=true;
  const others={};for(const k in ru)if(k!==w)others[k]=ru[k];p.users=others;
  if(w){const r=ru[w];
    if(!r)remoteOld=true;
    else{
      /* タロット：日ごとに合体。片方にしかない日・項目（読み解き・アドバイスカードなど）はもう片方にも入れる */
      const o=tGet(),rt=(r.tarot&&typeof r.tarot==="object")?r.tarot:{};let tc=false;
      for(const d of new Set([...Object.keys(o),...Object.keys(rt)])){const a=o[d],b=rt[d];
        if(!a&&b){o[d]=b;tc=true}else if(a&&!b)remoteOld=true;
        else if(a&&b){for(const x in b)if(!(x in a)){a[x]=b[x];tc=true}for(const x in a)if(!(x in b))remoteOld=true}}
      if(tc){tSave(o,true);changed=redraw=true}
      /* じっくりタロット（tsp.js） */
      if(window.spMerge){const m=window.spMerge(r.sp);if(m.changed)changed=redraw=true;if(m.remoteOld)remoteOld=true}
      /* 図鑑：カードごとに多いほう */
      const z=zGet(),rz=(r.zukan&&typeof r.zukan==="object")?r.zukan:{};let zc=false;
      for(const n of new Set([...Object.keys(z.c),...Object.keys(rz)])){const a=+z.c[n]||0,b=+rz[n]||0;if(b>a){z.c[n]=b;zc=true}else if(a>b)remoteOld=true}
      if(zc){try{localStorage.setItem(ZUKAN_K,JSON.stringify(z))}catch(e){}changed=redraw=true}
      /* 星座・ダークモード・ダイヤ：あとから変えたほう */
      const rs=+r.su||0;
      if(rs>(p.su||0)&&r.set&&typeof r.set==="object"){for(const x of["sign","theme","dia"])if(r.set[x]!=null)S[x]=r.set[x];p.su=rs;p.sig=JSON.stringify(perSet());save();changed=redraw=true;
        try{applyTheme()}catch(e){}try{if(window.syncSettingsUI)window.syncSettingsUI()}catch(e){}}
      else if((p.su||0)>rs)remoteOld=true}}
  perPut(p);
  if(redraw){try{renderFortune()}catch(e){}try{fTarotHist()}catch(e){}try{fZukan()}catch(e){}}
  return{changed,remoteOld}};
