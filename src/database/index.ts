import {Database} from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import {schema} from './schema';
import {EquationModel} from './models/Equation';

// Create the adapter
const adapter = new SQLiteAdapter({
  schema,
  dbName: 'MathPad',
  jsi: true, // Use JSI for better performance
  onSetUpError: error => {
    console.error('Database setup error:', error);
  },
});

// Create the database
export const database = new Database({
  adapter,
  modelClasses: [EquationModel],
});

/**
 * Initialize database
 */
export const initDatabase = async (): Promise<void> => {
  try {
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
};

/**
 * Reset database (for development/testing)
 */
export const resetDatabase = async (): Promise<void> => {
  try {
    await database.write(async () => {
      await database.unsafeResetDatabase();
    });
    console.log('Database reset successfully');
  } catch (error) {
    console.error('Failed to reset database:', error);
    throw error;
  }
};
