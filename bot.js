const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const CHANNEL_ID = "1498018753483374652";

client.on('guildMemberAdd', async (member) => {
  try {
    const channel = member.guild.channels.cache.get(CHANNEL_ID);
    if (!channel) return;

    const msg = await channel.send(
      `BIENVENU🎉 ${member} BR TOI ICI TU VA PAS REGRETTER 👀\n👉 https://discord.com/channels/1498017517807865956/1498018753483374652`
    );

    setTimeout(() => {
      msg.delete().catch(() => {});
    }, 30000);

  } catch (err) {
    console.error(err);
  }
});

client.once('ready', () => {
  console.log(`Bot connecté en tant que ${client.user.tag}`);
});

client.login(process.env.TOKEN);

// Serveur web pour garder le bot en vie
const app = express();
app.get('/', (req, res) => res.send('Bot is online ✅'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Web server running on port ${PORT}`));
