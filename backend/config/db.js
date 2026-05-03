import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const localFallback = 'mongodb://127.0.0.1:27017/team-task-manager';
    let uri = process.env.MONGODB_URI?.trim();

    if (uri?.startsWith('mongodb+srv://')) {
      const explicitUri = 'mongodb://revant:revanth18@ac-bme7vmd-shard-00-00.itgds50.mongodb.net:27017,ac-bme7vmd-shard-00-01.itgds50.mongodb.net:27017,ac-bme7vmd-shard-00-02.itgds50.mongodb.net:27017/team-task-manager?ssl=true&replicaSet=atlas-tmkw5f-shard-0&authSource=admin&retryWrites=true&w=majority';
      console.log('SRV URI found. Attempting explicit host list first, then local fallback...');
      uri = explicitUri;
    }

    uri = uri || localFallback;

    console.log('MONGO URI USED:', uri.startsWith('mongodb://') && uri.includes('revant') ? 'mongodb://revant:***@<hosts>' : uri);

    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`MongoDB Connected ✅: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection attempt failed ❌: ${error.message}`);
    
    if (process.env.NODE_ENV === 'development') {
      console.log('\nDevelopment mode: Attempting local MongoDB fallback...');
      try {
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/team-task-manager', {
          useNewUrlParser: true,
          useUnifiedTopology: true,
          serverSelectionTimeoutMS: 3000,
        });
        console.log(`MongoDB Connected ✅ (local): ${conn.connection.host}`);
      } catch (localError) {
        console.error(`Local MongoDB also failed ❌: ${localError.message}`);
        console.error('\n⚠️  Unable to connect to any MongoDB instance.');
        console.error('To fix this:');
        console.error('  1. Start MongoDB locally: mongod');
        console.error('  2. Or update MONGODB_URI in .env to a working connection string');
        console.error('  3. Or ensure network can reach MongoDB Atlas');
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }
};

export default connectDB;