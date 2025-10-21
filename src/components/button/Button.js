import styles from './button.module.css';
export default function Button(props) {
  return (
    <a className={styles.button}>{props.text}</a>
  );
}