var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_CollectivitdecommunesdelaValledeKaysersberg_1 = new ol.format.GeoJSON();
var features_CollectivitdecommunesdelaValledeKaysersberg_1 = format_CollectivitdecommunesdelaValledeKaysersberg_1.readFeatures(json_CollectivitdecommunesdelaValledeKaysersberg_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CollectivitdecommunesdelaValledeKaysersberg_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CollectivitdecommunesdelaValledeKaysersberg_1.addFeatures(features_CollectivitdecommunesdelaValledeKaysersberg_1);
var lyr_CollectivitdecommunesdelaValledeKaysersberg_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CollectivitdecommunesdelaValledeKaysersberg_1, 
                style: style_CollectivitdecommunesdelaValledeKaysersberg_1,
                popuplayertitle: 'Collectivité de communes de la Vallée de Kaysersberg',
                interactive: false,
                title: '<img src="styles/legend/CollectivitdecommunesdelaValledeKaysersberg_1.png" /> Collectivité de communes de la Vallée de Kaysersberg'
            });
var format_Communes_2 = new ol.format.GeoJSON();
var features_Communes_2 = format_Communes_2.readFeatures(json_Communes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Communes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Communes_2.addFeatures(features_Communes_2);
var lyr_Communes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Communes_2, 
                style: style_Communes_2,
                popuplayertitle: 'Communes',
                interactive: false,
                title: '<img src="styles/legend/Communes_2.png" /> Communes'
            });
var format_LeBa_3 = new ol.format.GeoJSON();
var features_LeBa_3 = format_LeBa_3.readFeatures(json_LeBa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeBa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeBa_3.addFeatures(features_LeBa_3);
var lyr_LeBa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeBa_3, 
                style: style_LeBa_3,
                popuplayertitle: 'Le Bâa',
                interactive: true,
                title: '<img src="styles/legend/LeBa_3.png" /> Le Bâa'
            });
var format_LaWeiss_4 = new ol.format.GeoJSON();
var features_LaWeiss_4 = format_LaWeiss_4.readFeatures(json_LaWeiss_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LaWeiss_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LaWeiss_4.addFeatures(features_LaWeiss_4);
var lyr_LaWeiss_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LaWeiss_4, 
                style: style_LaWeiss_4,
                popuplayertitle: 'La Weiss',
                interactive: true,
                title: '<img src="styles/legend/LaWeiss_4.png" /> La Weiss'
            });
var format_LeStade_5 = new ol.format.GeoJSON();
var features_LeStade_5 = format_LeStade_5.readFeatures(json_LeStade_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeStade_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeStade_5.addFeatures(features_LeStade_5);
var lyr_LeStade_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeStade_5, 
                style: style_LeStade_5,
                popuplayertitle: 'Le Stade',
                interactive: true,
                title: '<img src="styles/legend/LeStade_5.png" /> Le Stade'
            });
var format_Hinteralspach_6 = new ol.format.GeoJSON();
var features_Hinteralspach_6 = format_Hinteralspach_6.readFeatures(json_Hinteralspach_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hinteralspach_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hinteralspach_6.addFeatures(features_Hinteralspach_6);
var lyr_Hinteralspach_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hinteralspach_6, 
                style: style_Hinteralspach_6,
                popuplayertitle: 'Hinteralspach',
                interactive: true,
                title: '<img src="styles/legend/Hinteralspach_6.png" /> Hinteralspach'
            });
var format_LaCroixdOrbey_7 = new ol.format.GeoJSON();
var features_LaCroixdOrbey_7 = format_LaCroixdOrbey_7.readFeatures(json_LaCroixdOrbey_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LaCroixdOrbey_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LaCroixdOrbey_7.addFeatures(features_LaCroixdOrbey_7);
var lyr_LaCroixdOrbey_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LaCroixdOrbey_7, 
                style: style_LaCroixdOrbey_7,
                popuplayertitle: 'La Croix d\'Orbey',
                interactive: true,
                title: '<img src="styles/legend/LaCroixdOrbey_7.png" /> La Croix d\'Orbey'
            });
var format_LesGrandsPrs_8 = new ol.format.GeoJSON();
var features_LesGrandsPrs_8 = format_LesGrandsPrs_8.readFeatures(json_LesGrandsPrs_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LesGrandsPrs_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LesGrandsPrs_8.addFeatures(features_LesGrandsPrs_8);
var lyr_LesGrandsPrs_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LesGrandsPrs_8, 
                style: style_LesGrandsPrs_8,
                popuplayertitle: 'Les Grands Prés',
                interactive: true,
                title: '<img src="styles/legend/LesGrandsPrs_8.png" /> Les Grands Prés'
            });
var format_LaBasse_9 = new ol.format.GeoJSON();
var features_LaBasse_9 = format_LaBasse_9.readFeatures(json_LaBasse_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LaBasse_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LaBasse_9.addFeatures(features_LaBasse_9);
var lyr_LaBasse_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LaBasse_9, 
                style: style_LaBasse_9,
                popuplayertitle: 'La Basse',
                interactive: true,
                title: '<img src="styles/legend/LaBasse_9.png" /> La Basse'
            });
var format_GrandRue_10 = new ol.format.GeoJSON();
var features_GrandRue_10 = format_GrandRue_10.readFeatures(json_GrandRue_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GrandRue_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GrandRue_10.addFeatures(features_GrandRue_10);
var lyr_GrandRue_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GrandRue_10, 
                style: style_GrandRue_10,
                popuplayertitle: 'Grand\'Rue',
                interactive: true,
                title: '<img src="styles/legend/GrandRue_10.png" /> Grand\'Rue'
            });
var group_LesZonesdActivitsdelaValledeKaysersberg = new ol.layer.Group({
                                layers: [lyr_LeBa_3,lyr_LaWeiss_4,lyr_LeStade_5,lyr_Hinteralspach_6,lyr_LaCroixdOrbey_7,lyr_LesGrandsPrs_8,lyr_LaBasse_9,lyr_GrandRue_10,],
                                fold: 'open',
                                title: 'Les Zones d\'Activités de la Vallée de Kaysersberg'});

lyr_GoogleSatellite_0.setVisible(true);lyr_CollectivitdecommunesdelaValledeKaysersberg_1.setVisible(true);lyr_Communes_2.setVisible(true);lyr_LeBa_3.setVisible(true);lyr_LaWeiss_4.setVisible(true);lyr_LeStade_5.setVisible(true);lyr_Hinteralspach_6.setVisible(true);lyr_LaCroixdOrbey_7.setVisible(true);lyr_LesGrandsPrs_8.setVisible(true);lyr_LaBasse_9.setVisible(true);lyr_GrandRue_10.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_CollectivitdecommunesdelaValledeKaysersberg_1,lyr_Communes_2,group_LesZonesdActivitsdelaValledeKaysersberg];
lyr_CollectivitdecommunesdelaValledeKaysersberg_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'NOM': 'NOM', 'CODE_SIREN': 'CODE_SIREN', 'NATURE': 'NATURE', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'INSEE_COM': 'INSEE_COM', 'INSEE_DEP': 'INSEE_DEP', 'ID_AUT_ADM': 'ID_AUT_ADM', });
lyr_Communes_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'INSEE_COM': 'INSEE_COM', 'INSEE_CAN': 'INSEE_CAN', 'INSEE_ARR': 'INSEE_ARR', 'INSEE_COL': 'INSEE_COL', 'INSEE_DEP': 'INSEE_DEP', 'INSEE_REG': 'INSEE_REG', 'POPULATION': 'POPULATION', 'SUPERF_CAD': 'SUPERF_CAD', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'CODE_POST': 'CODE_POST', 'NOM': 'NOM', 'CL_ARROND': 'CL_ARROND', 'CL_COLLTER': 'CL_COLLTER', 'CL_DEPART': 'CL_DEPART', 'CL_REGION': 'CL_REGION', 'CAPITALE': 'CAPITALE', 'DATE_RCT': 'DATE_RCT', 'RECENSEUR': 'RECENSEUR', 'CODE_SIREN': 'CODE_SIREN', 'SIREN_EPCI': 'SIREN_EPCI', 'ID_CH_LIEU': 'ID_CH_LIEU', 'ID_AUT_ADM': 'ID_AUT_ADM', });
lyr_LeBa_3.set('fieldAliases', {'fid': 'fid', 'IDU': 'IDU', 'NUMERO': 'NUMERO', 'FEUILLE': 'FEUILLE', 'SECTION': 'SECTION', 'CODE_DEP': 'CODE_DEP', 'NOM_COM': 'NOM_COM', 'CODE_COM': 'CODE_COM', 'COM_ABS': 'COM_ABS', 'CODE_ARR': 'CODE_ARR', 'CONTENANCE': 'CONTENANCE', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTOGRAPHIE AERIENNE': 'PHOTOGRAPHIE AERIENNE', });
lyr_LaWeiss_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTOGRAPHIE AERIENNE': 'PHOTOGRAPHIE AERIENNE', });
lyr_LeStade_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTOGRAPHIE AERIENNE': 'PHOTOGRAPHIE AERIENNE', });
lyr_Hinteralspach_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTOGRAPHIE AERIENNE': 'PHOTOGRAPHIE AERIENNE', });
lyr_LaCroixdOrbey_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTO AERIENNE': 'PHOTO AERIENNE', });
lyr_LesGrandsPrs_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTO AERIENNE': 'PHOTO AERIENNE', });
lyr_LaBasse_9.set('fieldAliases', {'fid': 'fid', 'IDU': 'IDU', 'NUMERO': 'NUMERO', 'FEUILLE': 'FEUILLE', 'SECTION': 'SECTION', 'CODE_DEP': 'CODE_DEP', 'NOM_COM': 'NOM_COM', 'CODE_COM': 'CODE_COM', 'COM_ABS': 'COM_ABS', 'CODE_ARR': 'CODE_ARR', 'CONTENANCE': 'CONTENANCE', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTO AERIENNE': 'PHOTO AERIENNE', });
lyr_GrandRue_10.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE (ha)': 'SUPERFICIE (ha)', 'PHOTOGRAPHIE AERIENNE': 'PHOTOGRAPHIE AERIENNE', });
lyr_CollectivitdecommunesdelaValledeKaysersberg_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'NOM': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'NATURE': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'INSEE_COM': 'TextEdit', 'INSEE_DEP': 'TextEdit', 'ID_AUT_ADM': 'TextEdit', });
lyr_Communes_2.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'INSEE_COM': 'TextEdit', 'INSEE_CAN': 'TextEdit', 'INSEE_ARR': 'TextEdit', 'INSEE_COL': 'TextEdit', 'INSEE_DEP': 'TextEdit', 'INSEE_REG': 'TextEdit', 'POPULATION': 'Range', 'SUPERF_CAD': 'Range', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'CODE_POST': 'TextEdit', 'NOM': 'TextEdit', 'CL_ARROND': 'TextEdit', 'CL_COLLTER': 'TextEdit', 'CL_DEPART': 'TextEdit', 'CL_REGION': 'TextEdit', 'CAPITALE': 'TextEdit', 'DATE_RCT': 'DateTime', 'RECENSEUR': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'SIREN_EPCI': 'TextEdit', 'ID_CH_LIEU': 'TextEdit', 'ID_AUT_ADM': 'TextEdit', });
lyr_LeBa_3.set('fieldImages', {'fid': 'TextEdit', 'IDU': 'TextEdit', 'NUMERO': 'TextEdit', 'FEUILLE': 'Range', 'SECTION': 'TextEdit', 'CODE_DEP': 'TextEdit', 'NOM_COM': 'TextEdit', 'CODE_COM': 'TextEdit', 'COM_ABS': 'TextEdit', 'CODE_ARR': 'TextEdit', 'CONTENANCE': 'Range', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTOGRAPHIE AERIENNE': 'ExternalResource', });
lyr_LaWeiss_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTOGRAPHIE AERIENNE': 'ExternalResource', });
lyr_LeStade_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTOGRAPHIE AERIENNE': 'ExternalResource', });
lyr_Hinteralspach_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTOGRAPHIE AERIENNE': 'ExternalResource', });
lyr_LaCroixdOrbey_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTO AERIENNE': 'ExternalResource', });
lyr_LesGrandsPrs_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTO AERIENNE': 'ExternalResource', });
lyr_LaBasse_9.set('fieldImages', {'fid': 'TextEdit', 'IDU': 'TextEdit', 'NUMERO': 'TextEdit', 'FEUILLE': 'Range', 'SECTION': 'TextEdit', 'CODE_DEP': 'TextEdit', 'NOM_COM': 'TextEdit', 'CODE_COM': 'TextEdit', 'COM_ABS': 'TextEdit', 'CODE_ARR': 'TextEdit', 'CONTENANCE': 'Range', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTO AERIENNE': 'ExternalResource', });
lyr_GrandRue_10.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE (ha)': 'TextEdit', 'PHOTOGRAPHIE AERIENNE': 'ExternalResource', });
lyr_CollectivitdecommunesdelaValledeKaysersberg_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'NOM': 'no label', 'CODE_SIREN': 'no label', 'NATURE': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'INSEE_COM': 'no label', 'INSEE_DEP': 'no label', 'ID_AUT_ADM': 'no label', });
lyr_Communes_2.set('fieldLabels', {'fid': 'hidden field', 'ID': 'no label', 'INSEE_COM': 'no label', 'INSEE_CAN': 'no label', 'INSEE_ARR': 'no label', 'INSEE_COL': 'no label', 'INSEE_DEP': 'no label', 'INSEE_REG': 'no label', 'POPULATION': 'no label', 'SUPERF_CAD': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'CODE_POST': 'no label', 'NOM': 'no label', 'CL_ARROND': 'no label', 'CL_COLLTER': 'no label', 'CL_DEPART': 'no label', 'CL_REGION': 'no label', 'CAPITALE': 'no label', 'DATE_RCT': 'no label', 'RECENSEUR': 'no label', 'CODE_SIREN': 'no label', 'SIREN_EPCI': 'no label', 'ID_CH_LIEU': 'no label', 'ID_AUT_ADM': 'no label', });
lyr_LeBa_3.set('fieldLabels', {'fid': 'hidden field', 'IDU': 'hidden field', 'NUMERO': 'hidden field', 'FEUILLE': 'hidden field', 'SECTION': 'hidden field', 'CODE_DEP': 'hidden field', 'NOM_COM': 'hidden field', 'CODE_COM': 'hidden field', 'COM_ABS': 'hidden field', 'CODE_ARR': 'hidden field', 'CONTENANCE': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTOGRAPHIE AERIENNE': 'no label', });
lyr_LaWeiss_4.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTOGRAPHIE AERIENNE': 'no label', });
lyr_LeStade_5.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTOGRAPHIE AERIENNE': 'no label', });
lyr_Hinteralspach_6.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTOGRAPHIE AERIENNE': 'no label', });
lyr_LaCroixdOrbey_7.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTO AERIENNE': 'no label', });
lyr_LesGrandsPrs_8.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTO AERIENNE': 'no label', });
lyr_LaBasse_9.set('fieldLabels', {'fid': 'hidden field', 'IDU': 'hidden field', 'NUMERO': 'hidden field', 'FEUILLE': 'hidden field', 'SECTION': 'hidden field', 'CODE_DEP': 'hidden field', 'NOM_COM': 'hidden field', 'CODE_COM': 'hidden field', 'COM_ABS': 'hidden field', 'CODE_ARR': 'hidden field', 'CONTENANCE': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTO AERIENNE': 'no label', });
lyr_GrandRue_10.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'COMMUNE': 'inline label - always visible', 'SUPERFICIE (ha)': 'inline label - always visible', 'PHOTOGRAPHIE AERIENNE': 'no label', });
lyr_GrandRue_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});