import React from 'react';
import { User } from '../types/User';
import styles from './UserCard.module.css';

interface Props {
  user: User;
}

const UserCard: React.FC<Props> = ({ user }) => {
  return (
    <div className={styles.card}>
      <div className={styles.name}>{user.name}</div>
      <div className={styles.email}>Email: {user.email}</div>
      <div className={styles.city}>City: {user.address.city}</div>
    </div>
  );
};

export default UserCard;