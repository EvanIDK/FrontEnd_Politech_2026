import styles from './TextInput.module.css';

type TextInputProps = {
  label: string;
  name?: string;
  value?: string;
  type?: 'text' | 'color';
  onChange?: (value: string) => void;
};

function TextInput({ label, name, value, type = 'text', onChange }: TextInputProps) {
  return (
    <label className={styles.field}>
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange?.(event.currentTarget.value)}
      />
    </label>
  );
}

export { TextInput };
