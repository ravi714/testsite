const mongoose = require('mongoose');

const companyStatsSchema = new mongoose.Schema({
  id: {
    type: String,
    default: 'company_stats',
    unique: true,
    required: true
  },
  clients: {
    type: Number,
    required: [true, 'Clients count is required'],
    min: [0, 'Clients count cannot be negative'],
    default: 150
  },
  projects: {
    type: Number,
    required: [true, 'Projects count is required'],
    min: [0, 'Projects count cannot be negative'],
    default: 200
  },
  successRate: {
    type: Number,
    required: [true, 'Success rate is required'],
    min: [0, 'Success rate cannot be less than 0'],
    max: [100, 'Success rate cannot exceed 100'],
    default: 98
  },
  experience: {
    type: Number,
    required: [true, 'Experience is required'],
    min: [0, 'Experience cannot be negative'],
    default: 5
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update the updatedAt field before saving
companyStatsSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Static method to get or create default stats
companyStatsSchema.statics.getOrCreateDefault = async function() {
  let stats = await this.findOne({ id: 'company_stats' });
  
  if (!stats) {
    stats = new this({
      id: 'company_stats',
      clients: 150,
      projects: 200,
      successRate: 98,
      experience: 5
    });
    await stats.save();
    console.log('✅ Created default company stats');
  }
  
  return stats;
};

module.exports = mongoose.model('CompanyStats', companyStatsSchema);