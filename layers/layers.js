var wms_layers = [];

var format_EspaceVert_0 = new ol.format.GeoJSON();
var features_EspaceVert_0 = format_EspaceVert_0.readFeatures(json_EspaceVert_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EspaceVert_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EspaceVert_0.addFeatures(features_EspaceVert_0);
var lyr_EspaceVert_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EspaceVert_0, 
                style: style_EspaceVert_0,
                popuplayertitle: 'Espace Vert',
                interactive: true,
                title: '<img src="styles/legend/EspaceVert_0.png" /> Espace Vert'
            });
var format_Hydrographie_1 = new ol.format.GeoJSON();
var features_Hydrographie_1 = format_Hydrographie_1.readFeatures(json_Hydrographie_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hydrographie_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hydrographie_1.addFeatures(features_Hydrographie_1);
var lyr_Hydrographie_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hydrographie_1, 
                style: style_Hydrographie_1,
                popuplayertitle: 'Hydrographie',
                interactive: true,
                title: '<img src="styles/legend/Hydrographie_1.png" /> Hydrographie'
            });
var format_Rue_2 = new ol.format.GeoJSON();
var features_Rue_2 = format_Rue_2.readFeatures(json_Rue_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rue_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rue_2.addFeatures(features_Rue_2);
var lyr_Rue_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rue_2, 
                style: style_Rue_2,
                popuplayertitle: 'Rue',
                interactive: true,
                title: '<img src="styles/legend/Rue_2.png" /> Rue'
            });
var format_Numero_darr_1_3 = new ol.format.GeoJSON();
var features_Numero_darr_1_3 = format_Numero_darr_1_3.readFeatures(json_Numero_darr_1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_1_3.addFeatures(features_Numero_darr_1_3);
var lyr_Numero_darr_1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_1_3, 
                style: style_Numero_darr_1_3,
                popuplayertitle: 'Numero_darr_1',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_1_3.png" /> Numero_darr_1'
            });
var format_Numero_darr_2_4 = new ol.format.GeoJSON();
var features_Numero_darr_2_4 = format_Numero_darr_2_4.readFeatures(json_Numero_darr_2_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_2_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_2_4.addFeatures(features_Numero_darr_2_4);
var lyr_Numero_darr_2_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_2_4, 
                style: style_Numero_darr_2_4,
                popuplayertitle: 'Numero_darr_2',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_2_4.png" /> Numero_darr_2'
            });
var format_Numero_darr_3_5 = new ol.format.GeoJSON();
var features_Numero_darr_3_5 = format_Numero_darr_3_5.readFeatures(json_Numero_darr_3_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_3_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_3_5.addFeatures(features_Numero_darr_3_5);
var lyr_Numero_darr_3_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_3_5, 
                style: style_Numero_darr_3_5,
                popuplayertitle: 'Numero_darr_3',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_3_5.png" /> Numero_darr_3'
            });
var format_Numero_darr_4_6 = new ol.format.GeoJSON();
var features_Numero_darr_4_6 = format_Numero_darr_4_6.readFeatures(json_Numero_darr_4_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_4_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_4_6.addFeatures(features_Numero_darr_4_6);
var lyr_Numero_darr_4_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_4_6, 
                style: style_Numero_darr_4_6,
                popuplayertitle: 'Numero_darr_4',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_4_6.png" /> Numero_darr_4'
            });
var format_Numero_darr_5_7 = new ol.format.GeoJSON();
var features_Numero_darr_5_7 = format_Numero_darr_5_7.readFeatures(json_Numero_darr_5_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_5_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_5_7.addFeatures(features_Numero_darr_5_7);
var lyr_Numero_darr_5_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_5_7, 
                style: style_Numero_darr_5_7,
                popuplayertitle: 'Numero_darr_5',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_5_7.png" /> Numero_darr_5'
            });
var format_Numero_darr_6_8 = new ol.format.GeoJSON();
var features_Numero_darr_6_8 = format_Numero_darr_6_8.readFeatures(json_Numero_darr_6_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_6_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_6_8.addFeatures(features_Numero_darr_6_8);
var lyr_Numero_darr_6_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_6_8, 
                style: style_Numero_darr_6_8,
                popuplayertitle: 'Numero_darr_6',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_6_8.png" /> Numero_darr_6'
            });
var format_Numero_darr_7_9 = new ol.format.GeoJSON();
var features_Numero_darr_7_9 = format_Numero_darr_7_9.readFeatures(json_Numero_darr_7_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_7_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_7_9.addFeatures(features_Numero_darr_7_9);
var lyr_Numero_darr_7_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_7_9, 
                style: style_Numero_darr_7_9,
                popuplayertitle: 'Numero_darr_7',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_7_9.png" /> Numero_darr_7'
            });
var format_Numero_darr_8_10 = new ol.format.GeoJSON();
var features_Numero_darr_8_10 = format_Numero_darr_8_10.readFeatures(json_Numero_darr_8_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_8_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_8_10.addFeatures(features_Numero_darr_8_10);
var lyr_Numero_darr_8_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_8_10, 
                style: style_Numero_darr_8_10,
                popuplayertitle: 'Numero_darr_8',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_8_10.png" /> Numero_darr_8'
            });
var format_Numero_darr_9_11 = new ol.format.GeoJSON();
var features_Numero_darr_9_11 = format_Numero_darr_9_11.readFeatures(json_Numero_darr_9_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_9_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_9_11.addFeatures(features_Numero_darr_9_11);
var lyr_Numero_darr_9_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_9_11, 
                style: style_Numero_darr_9_11,
                popuplayertitle: 'Numero_darr_9',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_9_11.png" /> Numero_darr_9'
            });
var format_Numero_darr_10_12 = new ol.format.GeoJSON();
var features_Numero_darr_10_12 = format_Numero_darr_10_12.readFeatures(json_Numero_darr_10_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_10_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_10_12.addFeatures(features_Numero_darr_10_12);
var lyr_Numero_darr_10_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_10_12, 
                style: style_Numero_darr_10_12,
                popuplayertitle: 'Numero_darr_10',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_10_12.png" /> Numero_darr_10'
            });
var format_Numero_darr_11_13 = new ol.format.GeoJSON();
var features_Numero_darr_11_13 = format_Numero_darr_11_13.readFeatures(json_Numero_darr_11_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_11_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_11_13.addFeatures(features_Numero_darr_11_13);
var lyr_Numero_darr_11_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_11_13, 
                style: style_Numero_darr_11_13,
                popuplayertitle: 'Numero_darr_11',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_11_13.png" /> Numero_darr_11'
            });
var format_Numero_darr_12_14 = new ol.format.GeoJSON();
var features_Numero_darr_12_14 = format_Numero_darr_12_14.readFeatures(json_Numero_darr_12_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_12_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_12_14.addFeatures(features_Numero_darr_12_14);
var lyr_Numero_darr_12_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_12_14, 
                style: style_Numero_darr_12_14,
                popuplayertitle: 'Numero_darr_12',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_12_14.png" /> Numero_darr_12'
            });
var format_Numero_darr_13_15 = new ol.format.GeoJSON();
var features_Numero_darr_13_15 = format_Numero_darr_13_15.readFeatures(json_Numero_darr_13_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_13_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_13_15.addFeatures(features_Numero_darr_13_15);
var lyr_Numero_darr_13_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_13_15, 
                style: style_Numero_darr_13_15,
                popuplayertitle: 'Numero_darr_13',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_13_15.png" /> Numero_darr_13'
            });
var format_Numero_darr_14_16 = new ol.format.GeoJSON();
var features_Numero_darr_14_16 = format_Numero_darr_14_16.readFeatures(json_Numero_darr_14_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_14_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_14_16.addFeatures(features_Numero_darr_14_16);
var lyr_Numero_darr_14_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_14_16, 
                style: style_Numero_darr_14_16,
                popuplayertitle: 'Numero_darr_14',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_14_16.png" /> Numero_darr_14'
            });
var format_Numero_darr_15_17 = new ol.format.GeoJSON();
var features_Numero_darr_15_17 = format_Numero_darr_15_17.readFeatures(json_Numero_darr_15_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_15_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_15_17.addFeatures(features_Numero_darr_15_17);
var lyr_Numero_darr_15_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_15_17, 
                style: style_Numero_darr_15_17,
                popuplayertitle: 'Numero_darr_15',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_15_17.png" /> Numero_darr_15'
            });
var format_Numero_darr_16_18 = new ol.format.GeoJSON();
var features_Numero_darr_16_18 = format_Numero_darr_16_18.readFeatures(json_Numero_darr_16_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_16_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_16_18.addFeatures(features_Numero_darr_16_18);
var lyr_Numero_darr_16_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_16_18, 
                style: style_Numero_darr_16_18,
                popuplayertitle: 'Numero_darr_16',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_16_18.png" /> Numero_darr_16'
            });
var format_Numero_darr_17_19 = new ol.format.GeoJSON();
var features_Numero_darr_17_19 = format_Numero_darr_17_19.readFeatures(json_Numero_darr_17_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_17_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_17_19.addFeatures(features_Numero_darr_17_19);
var lyr_Numero_darr_17_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_17_19, 
                style: style_Numero_darr_17_19,
                popuplayertitle: 'Numero_darr_17',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_17_19.png" /> Numero_darr_17'
            });
var format_Numero_darr_18_20 = new ol.format.GeoJSON();
var features_Numero_darr_18_20 = format_Numero_darr_18_20.readFeatures(json_Numero_darr_18_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_18_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_18_20.addFeatures(features_Numero_darr_18_20);
var lyr_Numero_darr_18_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_18_20, 
                style: style_Numero_darr_18_20,
                popuplayertitle: 'Numero_darr_18',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_18_20.png" /> Numero_darr_18'
            });
var format_Numero_darr_19_21 = new ol.format.GeoJSON();
var features_Numero_darr_19_21 = format_Numero_darr_19_21.readFeatures(json_Numero_darr_19_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_19_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_19_21.addFeatures(features_Numero_darr_19_21);
var lyr_Numero_darr_19_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_19_21, 
                style: style_Numero_darr_19_21,
                popuplayertitle: 'Numero_darr_19',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_19_21.png" /> Numero_darr_19'
            });
var format_Numero_darr_20_22 = new ol.format.GeoJSON();
var features_Numero_darr_20_22 = format_Numero_darr_20_22.readFeatures(json_Numero_darr_20_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numero_darr_20_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numero_darr_20_22.addFeatures(features_Numero_darr_20_22);
var lyr_Numero_darr_20_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numero_darr_20_22, 
                style: style_Numero_darr_20_22,
                popuplayertitle: 'Numero_darr_20',
                interactive: true,
                title: '<img src="styles/legend/Numero_darr_20_22.png" /> Numero_darr_20'
            });
var format_Mtro_23 = new ol.format.GeoJSON();
var features_Mtro_23 = format_Mtro_23.readFeatures(json_Mtro_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mtro_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mtro_23.addFeatures(features_Mtro_23);
var lyr_Mtro_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mtro_23, 
                style: style_Mtro_23,
                popuplayertitle: 'Métro',
                interactive: true,
    title: 'Métro<br />\
    <img src="styles/legend/Mtro_23_0.png" /> 1<br />\
    <img src="styles/legend/Mtro_23_1.png" /> 10<br />\
    <img src="styles/legend/Mtro_23_2.png" /> 11<br />\
    <img src="styles/legend/Mtro_23_3.png" /> 12<br />\
    <img src="styles/legend/Mtro_23_4.png" /> 13<br />\
    <img src="styles/legend/Mtro_23_5.png" /> 14<br />\
    <img src="styles/legend/Mtro_23_6.png" /> 2<br />\
    <img src="styles/legend/Mtro_23_7.png" /> 3<br />\
    <img src="styles/legend/Mtro_23_8.png" /> 3B<br />\
    <img src="styles/legend/Mtro_23_9.png" /> 4<br />\
    <img src="styles/legend/Mtro_23_10.png" /> 5<br />\
    <img src="styles/legend/Mtro_23_11.png" /> 6<br />\
    <img src="styles/legend/Mtro_23_12.png" /> 7<br />\
    <img src="styles/legend/Mtro_23_13.png" /> 7B<br />\
    <img src="styles/legend/Mtro_23_14.png" /> 8<br />\
    <img src="styles/legend/Mtro_23_15.png" /> 9<br />' });
var format_Vlib_24 = new ol.format.GeoJSON();
var features_Vlib_24 = format_Vlib_24.readFeatures(json_Vlib_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vlib_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vlib_24.addFeatures(features_Vlib_24);
var lyr_Vlib_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vlib_24, 
                style: style_Vlib_24,
                popuplayertitle: 'Vélib',
                interactive: true,
                title: '<img src="styles/legend/Vlib_24.png" /> Vélib'
            });
var format_StationdeMtro_25 = new ol.format.GeoJSON();
var features_StationdeMtro_25 = format_StationdeMtro_25.readFeatures(json_StationdeMtro_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StationdeMtro_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StationdeMtro_25.addFeatures(features_StationdeMtro_25);
var lyr_StationdeMtro_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StationdeMtro_25, 
                style: style_StationdeMtro_25,
                popuplayertitle: 'Station de Métro',
                interactive: true,
                title: '<img src="styles/legend/StationdeMtro_25.png" /> Station de Métro'
            });
var group_Batiment = new ol.layer.Group({
                                layers: [lyr_Numero_darr_1_3,lyr_Numero_darr_2_4,lyr_Numero_darr_3_5,lyr_Numero_darr_4_6,lyr_Numero_darr_5_7,lyr_Numero_darr_6_8,lyr_Numero_darr_7_9,lyr_Numero_darr_8_10,lyr_Numero_darr_9_11,lyr_Numero_darr_10_12,lyr_Numero_darr_11_13,lyr_Numero_darr_12_14,lyr_Numero_darr_13_15,lyr_Numero_darr_14_16,lyr_Numero_darr_15_17,lyr_Numero_darr_16_18,lyr_Numero_darr_17_19,lyr_Numero_darr_18_20,lyr_Numero_darr_19_21,lyr_Numero_darr_20_22,],
                                fold: 'close',
                                title: 'Batiment'});

lyr_EspaceVert_0.setVisible(true);lyr_Hydrographie_1.setVisible(true);lyr_Rue_2.setVisible(true);lyr_Numero_darr_1_3.setVisible(true);lyr_Numero_darr_2_4.setVisible(true);lyr_Numero_darr_3_5.setVisible(true);lyr_Numero_darr_4_6.setVisible(true);lyr_Numero_darr_5_7.setVisible(true);lyr_Numero_darr_6_8.setVisible(true);lyr_Numero_darr_7_9.setVisible(true);lyr_Numero_darr_8_10.setVisible(true);lyr_Numero_darr_9_11.setVisible(true);lyr_Numero_darr_10_12.setVisible(true);lyr_Numero_darr_11_13.setVisible(true);lyr_Numero_darr_12_14.setVisible(true);lyr_Numero_darr_13_15.setVisible(true);lyr_Numero_darr_14_16.setVisible(true);lyr_Numero_darr_15_17.setVisible(true);lyr_Numero_darr_16_18.setVisible(true);lyr_Numero_darr_17_19.setVisible(true);lyr_Numero_darr_18_20.setVisible(true);lyr_Numero_darr_19_21.setVisible(true);lyr_Numero_darr_20_22.setVisible(true);lyr_Mtro_23.setVisible(true);lyr_Vlib_24.setVisible(true);lyr_StationdeMtro_25.setVisible(true);
var layersList = [lyr_EspaceVert_0,lyr_Hydrographie_1,lyr_Rue_2,group_Batiment,lyr_Mtro_23,lyr_Vlib_24,lyr_StationdeMtro_25];
lyr_EspaceVert_0.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', });
lyr_Hydrographie_1.set('fieldAliases', {'fid': 'fid', });
lyr_Rue_2.set('fieldAliases', {'fid': 'fid', });
lyr_Numero_darr_1_3.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_2_4.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_3_5.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_4_6.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_5_7.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_6_8.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_7_9.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_8_10.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_9_11.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_10_12.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_11_13.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_12_14.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_13_15.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_14_16.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_15_17.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_16_18.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_17_19.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_18_20.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_19_21.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Numero_darr_20_22.set('fieldAliases', {'fid': 'fid', 'hauteur': 'hauteur', 'Identifiant': 'Identifiant', 'Numero_darr': 'Numero_darr', 'Numero_darr_1': 'Numero_darr_1', 'Nom_de_larr': 'Nom_de_larr', 'Nom_officie': 'Nom_officie', 'N_SQ_CO': 'N_SQ_CO', 'Surface': 'Surface', 'Perimetre': 'Perimetre', });
lyr_Mtro_23.set('fieldAliases', {'fid': 'fid', 'Short_Name': 'Short_Name', });
lyr_Vlib_24.set('fieldAliases', {'fid': 'fid', 'Nom_de_la_s': 'Nom_de_la_s', });
lyr_StationdeMtro_25.set('fieldAliases', {'fid': 'fid', 'stop_name': 'stop_name', });
lyr_EspaceVert_0.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', });
lyr_Hydrographie_1.set('fieldImages', {'fid': 'TextEdit', });
lyr_Rue_2.set('fieldImages', {'fid': 'TextEdit', });
lyr_Numero_darr_1_3.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_2_4.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_3_5.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_4_6.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_5_7.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_6_8.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_7_9.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_8_10.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_9_11.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_10_12.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_11_13.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_12_14.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_13_15.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_14_16.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_15_17.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_16_18.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_17_19.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_18_20.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_19_21.set('fieldImages', {'fid': '', 'hauteur': '', 'Identifiant': '', 'Numero_darr': '', 'Numero_darr_1': '', 'Nom_de_larr': '', 'Nom_officie': '', 'N_SQ_CO': '', 'Surface': '', 'Perimetre': '', });
lyr_Numero_darr_20_22.set('fieldImages', {'fid': 'TextEdit', 'hauteur': 'TextEdit', 'Identifiant': 'TextEdit', 'Numero_darr': 'TextEdit', 'Numero_darr_1': 'TextEdit', 'Nom_de_larr': 'TextEdit', 'Nom_officie': 'TextEdit', 'N_SQ_CO': 'TextEdit', 'Surface': 'TextEdit', 'Perimetre': 'TextEdit', });
lyr_Mtro_23.set('fieldImages', {'fid': 'TextEdit', 'Short_Name': 'TextEdit', });
lyr_Vlib_24.set('fieldImages', {'fid': 'TextEdit', 'Nom_de_la_s': 'TextEdit', });
lyr_StationdeMtro_25.set('fieldImages', {'fid': 'TextEdit', 'stop_name': 'TextEdit', });
lyr_EspaceVert_0.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', });
lyr_Hydrographie_1.set('fieldLabels', {'fid': 'no label', });
lyr_Rue_2.set('fieldLabels', {'fid': 'no label', });
lyr_Numero_darr_1_3.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_2_4.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_3_5.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_4_6.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_5_7.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_6_8.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_7_9.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_8_10.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_9_11.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_10_12.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_11_13.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_12_14.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_13_15.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_14_16.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_15_17.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_16_18.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_17_19.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_18_20.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_19_21.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Numero_darr_20_22.set('fieldLabels', {'fid': 'no label', 'hauteur': 'no label', 'Identifiant': 'no label', 'Numero_darr': 'no label', 'Numero_darr_1': 'no label', 'Nom_de_larr': 'no label', 'Nom_officie': 'no label', 'N_SQ_CO': 'no label', 'Surface': 'no label', 'Perimetre': 'no label', });
lyr_Mtro_23.set('fieldLabels', {'fid': 'no label', 'Short_Name': 'no label', });
lyr_Vlib_24.set('fieldLabels', {'fid': 'no label', 'Nom_de_la_s': 'no label', });
lyr_StationdeMtro_25.set('fieldLabels', {'fid': 'no label', 'stop_name': 'no label', });
lyr_StationdeMtro_25.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});