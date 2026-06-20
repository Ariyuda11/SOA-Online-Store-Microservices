const amqp = require('amqplib');

async function startConsumer() {
  try {
    const connection = await amqp.connect('amqp://rabbitmq');
    const channel = await connection.createChannel();

    const queue = 'order_queue';

    await channel.assertQueue(queue, {
      durable: false
    });

    console.log('Notification Service Started...');
    console.log(`Waiting messages from queue: ${queue}`);

    channel.consume(queue, (message) => {
      if (message !== null) {

        const order = JSON.parse(
          message.content.toString()
        );

        console.log('\n================================');
        console.log('NEW ORDER NOTIFICATION');
        console.log('================================');
        console.log(`Order ID    : ${order.id}`);
        console.log(`Customer    : ${order.userName}`);
        console.log(`Product     : ${order.productName}`);
        console.log(`Quantity    : ${order.quantity}`);
        console.log(`Total Price : Rp ${order.total}`);
        console.log(`Status      : ${order.status}`);
        console.log(`Received At : ${new Date().toLocaleString()}`);
        console.log('================================\n');

        channel.ack(message);
      }
    });

  } catch (error) {
    console.log('RabbitMQ Connection Error:', error.message);

    setTimeout(() => {
      startConsumer();
    }, 5000);
  }
}

startConsumer();