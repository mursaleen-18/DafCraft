import { CreateDateColumn, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum RegistrationStatus {
  Registered = 'registered',
  Cancelled = 'cancelled',
}

@Entity({ name: 'registrations' })
export class Registration {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'event_id', type: 'int', unsigned: true })
  eventId!: number;

  @Column({ name: 'participant_id', type: 'int', unsigned: true })
  participantId!: number;

  @Column({ type: 'enum', enum: RegistrationStatus, default: RegistrationStatus.Registered })
  status!: RegistrationStatus;

  @CreateDateColumn({ name: 'registered_at', type: 'timestamp' })
  registeredAt!: Date;
}
