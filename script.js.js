// Cấu hình GeoServer và WFS
const geoserverUrl = "http://localhost:8080/geoserver/webgis";
const workspace = "webgis";
const layerName = "benh_vien"; // Tên layer bệnh viện trong GeoServer
const fullLayerName = workspace + ":" + layerName;
const hospitalNameField = "name"; // Tên trường của bệnh viện

// Tải dữ liệu bệnh viện từ GeoServer qua WFS
async function loadHospitalData() {
  const wfsUrl = geoserverUrl + "/ows?service=WFS" +
                 "&version=1.0.0" +
                 "&request=GetFeature" +
                 "&typeName=" + encodeURIComponent(fullLayerName) +
                 "&outputFormat=application/json";

  try {
    const response = await fetch(wfsUrl);
    if (!response.ok) {
      throw new Error("Không thể tải dữ liệu WFS từ GeoServer");
    }

    const data = await response.json();
    console.log("Dữ liệu bệnh viện:", data.features);

    // Hiển thị dữ liệu bệnh viện trên bản đồ
    const hospitalLayer = L.geoJSON(data, {
      pointToLayer: function(feature, latlng) {
        return L.marker(latlng); // Tạo marker cho bệnh viện
      },
      onEachFeature: function(feature, layer) {
        const name = feature.properties[hospitalNameField];
        layer.bindPopup("<b>" + name + "</b>");
      }
    }).addTo(map);
  } catch (error) {
    console.error("Lỗi tải dữ liệu:", error);
  }
}

// Gọi hàm để tải và hiển thị bệnh viện
loadHospitalData();