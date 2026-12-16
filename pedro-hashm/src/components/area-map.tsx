import { useState } from 'react';
import { Modal, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Polygon, Polyline, type LatLng } from 'react-native-maps';
import { Action, ui } from './ui';
import { record } from '@/services/forms';

export function polygons(value: unknown): LatLng[][] {
  const collection = record(value);
  if (!Array.isArray(collection.features)) return [];
  return collection.features.flatMap(feature => {
    const geometry = record(record(feature).geometry);
    if (geometry.type !== 'Polygon' || !Array.isArray(geometry.coordinates) || !Array.isArray(geometry.coordinates[0])) return [];
    const points = geometry.coordinates[0].flatMap((point: unknown) => Array.isArray(point) &&
      Number.isFinite(point[0]) && Number.isFinite(point[1]) ? [{ longitude: point[0], latitude: point[1] }] : []);
    const first = points[0];
    const last = points[points.length - 1];
    if (points.length > 3 && first.latitude === last.latitude && first.longitude === last.longitude) points.pop();
    return points.length >= 3 ? [points] : [];
  });
}

export default function AreaMap({ value, onChange }: { value: unknown; onChange?: (value: unknown) => void }) {
  const [open, setOpen] = useState(false);
  const [areas, setAreas] = useState<LatLng[][]>([]);
  const [points, setPoints] = useState<LatLng[]>([]);
  const saved = polygons(value);
  function show() { setAreas(saved); setPoints([]); setOpen(true); }
  function save() {
    const features = areas.map(area => ({
      type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[...area, area[0]].map(point => [point.longitude, point.latitude])] },
    }));
    onChange?.(features.length ? JSON.stringify({ type: 'FeatureCollection', features }) : '');
    setOpen(false);
  }
  const center = areas[0]?.[0] ?? { latitude: -8.42, longitude: -37.06 };
  return <View style={{ gap: 8 }}>
    <Text style={ui.heading}>Mapa das áreas afetadas</Text>
    <Action title={(onChange ? 'Editar mapa' : 'Ver mapa') + ' (' + saved.length + ')'} onPress={show} />
    <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
      <SafeAreaView style={ui.safe}>
        <MapView style={{ flex: 1 }} initialRegion={{ ...center, latitudeDelta: 0.25, longitudeDelta: 0.25 }}
          onPress={onChange ? event => setPoints(current => [...current, event.nativeEvent.coordinate]) : undefined}>
          {areas.map((area, index) => <Polygon key={index} coordinates={area} strokeColor="#154580" fillColor="#3674bc55" />)}
          {points.length > 1 && <Polyline coordinates={points} strokeWidth={3} strokeColor="#b52838" />}
        </MapView>
        <View style={{ padding: 12, gap: 6 }}>
          {onChange && <>
            <Text style={ui.text}>Toque no mapa para marcar pelo menos três pontos por área.</Text>
            <Action title="Adicionar área" disabled={points.length < 3} onPress={() => { setAreas(current => [...current, points]); setPoints([]); }} />
            <Action title="Desfazer último ponto ou área" disabled={!points.length && !areas.length} onPress={() => points.length ? setPoints(points.slice(0, -1)) : setAreas(areas.slice(0, -1))} />
            <Action title="Salvar áreas" disabled={points.length > 0} onPress={save} />
          </>}
          <Action title="Fechar mapa" onPress={() => setOpen(false)} />
        </View>
      </SafeAreaView>
    </Modal>
  </View>;
}
