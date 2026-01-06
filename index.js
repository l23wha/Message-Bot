const { Client, Events, GatewayIntentBits, InteractionCallback } =require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent] });

client.on("messageCreate",(message)=>{
     if(message.author.bot) return;
    message.reply({
        content:"Hi Fr0m B0t",
    })
     
})

client.on("interactionCreate",interaction=>{
      console.log(interaction);
       interaction.reply("Pong!!");
      
});
  const token = process.env.BOT_TOKEN;

client.login (token);