import amqp from 'amqplib'

export interface IBrokerConnection{
 connect(): Promise<amqp.Channel>
 close(): Promise<void>
}
