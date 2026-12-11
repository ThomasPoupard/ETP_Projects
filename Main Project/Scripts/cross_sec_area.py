import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

csv_file = r"../Data/water_river_profile_cross_sections_river_name-Aare_gwl_no-CH0000370000_gewiss_address-212154_etc.csv"

target_width = 32  # Desired cross-section width [m]

df = pd.read_csv(csv_file)

# Identify the riverbed boundaries
left_idx = df.index[df["point_role"] == "SohlenbegrenzungLinks"][0]
right_idx = df.index[df["point_role"] == "SohlenbegrenzungRechts"][0]

start_idx = min(left_idx, right_idx)
end_idx = max(left_idx, right_idx)

section = df.loc[start_idx:end_idx].copy().reset_index(drop=True)

P1 = section.loc[section["point_role"] == "SohlenbegrenzungLinks", ["easting", "northing"]].iloc[0].to_numpy(dtype=float)
P2 = section.loc[section["point_role"] == "SohlenbegrenzungRechts", ["easting", "northing"]].iloc[0].to_numpy(dtype=float)

# Water surface elevation
water_surface_elevation = section["height"].max()

# Orthogonal projection onto straight line between leftmost and rightmost survey samples
v = P2 - P1
L = np.linalg.norm(v)
u = v / L

points = section[["easting", "northing"]].to_numpy(dtype=float)
w = points - P1

t = np.dot(w, u)

projected_points = P1 + np.outer(t, u)

section["easting_projected"] = projected_points[:, 0]
section["northing_projected"] = projected_points[:, 1]
section["distance"] = t
section = section.sort_values("distance").reset_index(drop=True)

# Scale cross-section to target width
scaling_factor = target_width / L

distance = section["distance"].to_numpy() * scaling_factor
z = section["height"].to_numpy(dtype=float)

# calculate cross-sectional area
depth = np.maximum(water_surface_elevation - z, 0)
area = np.trapezoid(depth, distance)

print(f"Target cross-section width: {target_width:.3f} m")
print(f"Cross-sectional area: {area:.3f} m²")

# Plot
plt.figure(figsize=(12, 6))

plt.plot(distance, z, "ko-", label="Riverbed")
plt.axhline(water_surface_elevation, color="blue", linestyle="--", label="Water surface")
plt.fill_between(distance, z, water_surface_elevation, where=z < water_surface_elevation, interpolate=True, alpha=0.3, color="blue", label="Submerged area")

plt.xlabel("Scaled cross-section width [m]")
plt.ylabel("Elevation [m a.s.l.]")
plt.title(f"River cross-section (Width = {target_width:.2f} m, Area = {area:.2f} m²)")

plt.grid(True)
plt.legend()
plt.tight_layout()
plt.show()
