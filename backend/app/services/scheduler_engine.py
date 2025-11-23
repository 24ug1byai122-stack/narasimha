from datetime import datetime, timedelta

def optimize_schedule(tasks):
    # Sort tasks by Priority (High=1, Medium=2, Low=3) and Deadline
    priority_map = {"High": 1, "Medium": 2, "Low": 3}
    
    sorted_tasks = sorted(
        tasks, 
        key=lambda x: (priority_map.get(x.get('priority'), 3), x.get('deadline', '9999-99-99'))
    )

    # Start scheduling from 9:00 AM
    start_time = datetime.now().replace(hour=9, minute=0, second=0, microsecond=0)
    if start_time < datetime.now():
        start_time = datetime.now() + timedelta(hours=1)

    optimized_schedule = []
    
    for task in sorted_tasks:
        if task.get('completed'): continue

        duration = int(task.get('estimated_time', 30))
        
        optimized_schedule.append({
            "id": str(task.get("_id")),
            "time": start_time.strftime("%I:%M %p"),
            "title": task.get('title'),
            "desc": f"Focus block for {duration} mins",
            "status": "upcoming",
            "priority": task.get('priority')
        })
        
        start_time += timedelta(minutes=duration + 10) # Add 10 min break

    return optimized_schedule