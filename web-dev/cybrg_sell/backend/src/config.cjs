module.exports = {
    development: {
      username: 'postgres.lyferdvxrqzzeuhpslly',
      password: 'CHANGE_ME',
      database: 'postgres',
      host: 'aws-1-ap-south-1.pooler.supabase.com',
      port: 5432,
      dialect: 'postgres',
      dialectOptions: {
        ssl: { require: true, rejectUnauthorized: false }
      }
    }
  };
  