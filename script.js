document.addEventListener('DOMContentLoaded', () => {
    
    // Add Time Form Logic
    const addTimeForm = document.getElementById('addTimeForm');
    if (addTimeForm) {
        addTimeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const startHourStr = document.getElementById('startHour').value;
            const startMinStr = document.getElementById('startMinute').value;
            
            if(!startHourStr || !startMinStr) return;
            
            let hour = parseInt(startHourStr);
            let minute = parseInt(startMinStr);
            let ampm = document.getElementById('startAmPm').value;
            
            let addValue = parseInt(document.getElementById('addValue').value);
            let addUnit = document.getElementById('addUnit').value;

            // Convert current time to total minutes from 12:00 AM
            if (hour === 12) hour = 0;
            if (ampm === 'PM') hour += 12;
            
            let totalMinutes = (hour * 60) + minute;
            
            // Add time
            if (addUnit === 'hours') {
                totalMinutes += (addValue * 60);
            } else {
                totalMinutes += addValue;
            }
            
            // Normalize totalMinutes (handle next days)
            totalMinutes = totalMinutes % (24 * 60);
            if (totalMinutes < 0) totalMinutes += (24 * 60);
            
            // Convert back to 12 hour format
            let newHour = Math.floor(totalMinutes / 60);
            let newMinute = totalMinutes % 60;
            let newAmPm = newHour >= 12 ? 'PM' : 'AM';
            
            newHour = newHour % 12;
            if (newHour === 0) newHour = 12;
            
            const formattedMinute = newMinute.toString().padStart(2, '0');
            
            document.getElementById('resultTime').textContent = `${newHour}:${formattedMinute} ${newAmPm}`;
            document.getElementById('resultContainer').classList.remove('d-none');
        });
    }

    // Convert Time Form Logic
    const convertForm = document.getElementById('convertForm');
    if (convertForm) {
        convertForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const convHourStr = document.getElementById('convHour').value;
            const convMinStr = document.getElementById('convMinute').value;
            
            if(!convHourStr || !convMinStr) return;
            
            let hour24 = parseInt(convHourStr);
            let minute = parseInt(convMinStr);
            
            let ampm = hour24 >= 12 ? 'PM' : 'AM';
            let hour12 = hour24 % 12;
            if (hour12 === 0) hour12 = 12;
            
            const formattedMinute = minute.toString().padStart(2, '0');
            
            document.getElementById('convResultTime').textContent = `${hour12}:${formattedMinute} ${ampm}`;
            document.getElementById('convResultContainer').classList.remove('d-none');
        });
    }
});
