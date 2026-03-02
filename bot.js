const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const PREFIX = ".";

client.on("ready", () => {
  console.log(`تم تسجيل الدخول باسم ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  if (message.content === `${PREFIX}شخص عشوائي`) {

    // التحقق أن المرسل يملك صلاحية الأدمن (أعلى رتبة)
    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      return message.reply("❌ هذا الأمر متاح فقط لصاحب أعلى رتبة.");
    }

    try {
      // جلب جميع أعضاء السيرفر
      const members = await message.guild.members.fetch();

      // تصفية البوتات
      const humanMembers = members.filter(m => !m.user.bot);

      // اختيار عضو عشوائي
      const randomMember = humanMembers.random();

      message.channel.send(`🎉 الشخص العشوائي هو: ${randomMember}`);
    } catch (err) {
      console.error(err);
      message.reply("حدث خطأ أثناء السحب.");
    }
  }
});

client.login(process.env.TOKEN);
