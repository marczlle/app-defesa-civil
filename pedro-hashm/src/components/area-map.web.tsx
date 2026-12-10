import { Field } from './ui';
export default function AreaMap({ value, onChange }: { value: unknown; onChange?: (value: unknown) => void }) {
  return <Field label="Áreas afetadas (GeoJSON)" multiline editable={!!onChange}
    value={typeof value === 'string' ? value : value ? JSON.stringify(value) : ''} onChangeText={onChange} />;
}
