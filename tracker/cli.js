#!/usr/bin/env node

/**
 * CLI Utility for Cosmic Watch Management
 * Provides helpful commands for development and deployment
 */

import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const commands = {
  help: {
    description: 'Show this help message',
    execute: () => {
      console.log(`
🌌 Cosmic Watch CLI

Usage: node cli.js [command]

Available Commands:
  help                  Show this help message
  setup-env            Create .env file from template
  start-docker         Build and start Docker containers
  stop-docker          Stop all Docker containers
  logs                 View Docker logs
  seed-db              Populate database with sample data
  clean-docker         Remove all Docker containers and volumes
  install-deps         Install all dependencies (backend + frontend)
  dev                  Start local development servers

Options:
  --service [name]     Specify service (backend, frontend, mongodb)
  --follow             Follow logs (with logs command)
  --build              Rebuild images (with start-docker)

Examples:
  node cli.js setup-env
  node cli.js start-docker --build
  node cli.js logs --service backend --follow
      `);
    }
  },

  'setup-env': {
    description: 'Create .env file from template',
    execute: async () => {
      try {
        const envTemplate = fs.readFileSync(path.join(process.cwd(), 'backend/.env.example'), 'utf8');
        fs.writeFileSync(path.join(process.cwd(), '.env'), envTemplate);
        console.log('✅ .env file created from template');
        console.log('📝 Please edit .env and add your NASA_API_KEY');
        console.log('🌐 Get your key from: https://api.nasa.gov');
      } catch (error) {
        console.error('❌ Error creating .env file:', error.message);
      }
    }
  },

  'start-docker': {
    description: 'Build and start Docker containers',
    execute: async (args) => {
      try {
        const build = args.includes('--build') ? '--build' : '';
        console.log('🐳 Starting Docker containers...');
        await execAsync(`docker-compose up -d ${build}`);
        console.log('✅ Containers started successfully');
        console.log('📱 Frontend: http://localhost:3000');
        console.log('🔌 Backend: http://localhost:5000');
      } catch (error) {
        console.error('❌ Error starting containers:', error.message);
      }
    }
  },

  'stop-docker': {
    description: 'Stop all Docker containers',
    execute: async () => {
      try {
        console.log('⏹️  Stopping Docker containers...');
        await execAsync('docker-compose down');
        console.log('✅ Containers stopped');
      } catch (error) {
        console.error('❌ Error stopping containers:', error.message);
      }
    }
  },

  'logs': {
    description: 'View Docker logs',
    execute: async (args) => {
      try {
        const service = args.includes('--service')
          ? args[args.indexOf('--service') + 1]
          : '';
        const follow = args.includes('--follow') ? '-f' : '';

        if (service) {
          console.log(`📊 Viewing logs for ${service}...`);
          await execAsync(`docker-compose logs ${follow} ${service}`);
        } else {
          console.log('📊 Viewing all logs...');
          await execAsync(`docker-compose logs ${follow}`);
        }
      } catch (error) {
        console.error('❌ Error viewing logs:', error.message);
      }
    }
  },

  'seed-db': {
    description: 'Populate database with sample data',
    execute: async () => {
      try {
        console.log('🌱 Seeding database...');
        await execAsync('cd backend && npm run seed');
        console.log('✅ Database seeded successfully');
      } catch (error) {
        console.error('❌ Error seeding database:', error.message);
      }
    }
  },

  'clean-docker': {
    description: 'Remove all Docker containers and volumes',
    execute: async () => {
      try {
        console.log('🧹 Cleaning up Docker...');
        await execAsync('docker-compose down -v');
        console.log('✅ Docker cleanup completed');
      } catch (error) {
        console.error('❌ Error cleaning Docker:', error.message);
      }
    }
  },

  'install-deps': {
    description: 'Install all dependencies',
    execute: async () => {
      try {
        console.log('📦 Installing backend dependencies...');
        await execAsync('cd backend && npm install');
        console.log('✅ Backend dependencies installed');

        console.log('📦 Installing frontend dependencies...');
        await execAsync('cd frontend && npm install');
        console.log('✅ Frontend dependencies installed');

        console.log('✅ All dependencies installed successfully');
      } catch (error) {
        console.error('❌ Error installing dependencies:', error.message);
      }
    }
  },

  'dev': {
    description: 'Start local development servers',
    execute: async () => {
      console.log('🚀 Starting development servers...');
      console.log('⚠️  Make sure MongoDB is running on port 27017');
      console.log('');

      // Start backend
      console.log('🔌 Starting backend (port 5000)...');
      exec('cd backend && npm run dev', (error) => {
        if (error) console.error('Backend error:', error);
      });

      // Start frontend
      console.log('📱 Starting frontend (port 3000)...');
      exec('cd frontend && npm run dev', (error) => {
        if (error) console.error('Frontend error:', error);
      });

      console.log('');
      console.log('✅ Development servers started!');
      console.log('📱 Frontend: http://localhost:3000');
      console.log('🔌 Backend: http://localhost:5000');
      console.log('');
      console.log('Press Ctrl+C to stop');
    }
  }
};

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0] || 'help';

if (commands[command]) {
  commands[command].execute(args.slice(1));
} else {
  console.error(`❌ Unknown command: ${command}`);
  console.log('Run "node cli.js help" for available commands');
  process.exit(1);
}
