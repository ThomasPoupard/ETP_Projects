// Generated from ESRI Shapefile (EPSG:2056)
// Units: m

var XYPlane = agb.GetXYPlane();
agb.SetActivePlane(XYPlane);

var Aar = XYPlane.newSketch();
Aar.Name = "Aar";

// Line part 1: 37 fit points
var S1 = Aar.SplineBegin();
with (S1)
{
    SplineFlexibility = agc.No;
    SplineXY(795.567917, 11.441844);
    SplineXY(775.229096, 60.045644);
    SplineXY(760.29789, 95.83552);
    SplineXY(743.565935, 136.202298);
    SplineXY(726.683919, 176.419013);
    SplineXY(705.975311, 226.389783);
    SplineXY(698.622255, 244.097143);
    SplineXY(672.136247, 310.124586);
    SplineXY(647.450987, 371.425065);
    SplineXY(632.819905, 406.239535);
    SplineXY(614.13714, 451.408308);
    SplineXY(595.529406, 495.901801);
    SplineXY(579.697826, 534.617893);
    SplineXY(559.814562, 582.562821);
    SplineXY(551.261007, 603.196397);
    SplineXY(536.479863, 639.136335);
    SplineXY(511.044291, 699.836564);
    SplineXY(486.208969, 760.3117);
    SplineXY(459.873023, 822.062365);
    SplineXY(444.791754, 859.277833);
    SplineXY(426.18402, 905.422012);
    SplineXY(402.324103, 964.171431);
    SplineXY(382.590901, 1012.416483);
    SplineXY(360.531733, 1066.739061);
    SplineXY(335.621379, 1128.489727);
    SplineXY(311.836493, 1186.413803);
    SplineXY(286.92614, 1247.714281);
    SplineXY(266.292564, 1297.760082);
    SplineXY(230.849374, 1382.457083);
    SplineXY(195.039531, 1468.254046);
    SplineXY(168.518248, 1530.585172);
    SplineXY(151.407742, 1567.739412);
    SplineXY(131.852879, 1611.126765);
    SplineXY(97.998522, 1687.512949);
    SplineXY(79.176966, 1729.555905);
    SplineXY(47.64475, 1785.04283);
    SplineXY(30.753758, 1815.47799);
    SplineFitPtEnd();
}

// Line part 2: 4 fit points
var S2 = Aar.SplineBegin();
with (S2)
{
    SplineFlexibility = agc.No;
    SplineXY(768.000779, 0);
    SplineXY(749.24911, 45.178892);
    SplineXY(683.913681, 196.17633);
    SplineXY(632.632258, 320.331352);
    SplineFitPtEnd();
}

// Line part 3: 18 fit points
var S3 = Aar.SplineBegin();
with (S3)
{
    SplineFlexibility = agc.No;
    SplineXY(632.32685, 321.070762);
    SplineXY(628.74154, 329.750986);
    SplineXY(575.021298, 460.905811);
    SplineXY(506.782072, 625.4543);
    SplineXY(456.16332, 749.734752);
    SplineXY(401.396392, 883.307527);
    SplineXY(335.759692, 1040.91922);
    SplineXY(284.964412, 1162.577053);
    SplineXY(259.253221, 1223.824037);
    SplineXY(230.197484, 1296.149827);
    SplineXY(201.559816, 1367.430447);
    SplineXY(164.978852, 1459.196407);
    SplineXY(134.041809, 1536.957083);
    SplineXY(122.544935, 1565.385718);
    SplineXY(97.66988, 1616.8081);
    SplineXY(61.506984, 1687.879686);
    SplineXY(30.778975, 1743.691785);
    SplineXY(0, 1798.071252);
    SplineFitPtEnd();
}

// Line part 4: 2 fit points
var S4 = Aar.SplineBegin();
with (S4)
{
    SplineFlexibility = agc.No;
    SplineXY(632.32685, 321.070762);
    SplineXY(632.632258, 320.331352);
    SplineFitPtEnd();
}

// Fix all splines.
XYPlane.FixedCon(S1, 1);
XYPlane.FixedCon(S2, 1);
XYPlane.FixedCon(S3, 1);
XYPlane.FixedCon(S4, 1);

XYPlane.EvalDimCons();
agb.Regen();

// Summary: 4 splines, 61 vertices.