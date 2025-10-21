export default {
  getTasksByPriority() {
    const tasks = getTasks?.data || [];
    const totals = {};
    tasks.forEach(task => {
      totals[task.priority] = (totals[task.priority] || 0) + 1;
    });
    return Object.entries(totals).map(([key, value]) => ({
      x: key,
      y: value
    }));
  },
	
  getTasksByOpportunityType() {
    const tasks = getTasks?.data || [];
    if (!tasks.length) return [];
    const totals = {};
    tasks.forEach(task => {
      const type = task.opportunity_type;  // ✅ Changed from opportunityType
      if (type) {
        totals[type] = (totals[type] || 0) + 1;
      }
    });
    return Object.entries(totals).map(([key, value]) => ({
      x: key,
      y: value
    }));
  }
};