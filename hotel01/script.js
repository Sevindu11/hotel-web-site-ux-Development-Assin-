// State variables
        let selectedDate = 13;
        let selectedTime = '9:15 AM- 9:30AM';
        let currentMonth = 2; // March = 2 (0-indexed)
        let currentYear = 2025;
        let notificationEnabled = true;

        // Month names
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        // DOM elements
        const monthYearElement = document.getElementById('monthYear');
        const calendarDaysElement = document.getElementById('calendarDays');
        const selectedDateTimeElement = document.getElementById('selectedDateTime');
        const notificationToggle = document.getElementById('notificationToggle');
        const prevMonthBtn = document.getElementById('prevMonth');
        const nextMonthBtn = document.getElementById('nextMonth');

        // Utility functions
        function getDaysInMonth(month, year) {
            return new Date(year, month + 1, 0).getDate();
        }

        function getFirstDayOfMonth(month, year) {
            return new Date(year, month, 1).getDay();
        }

        function updateSelectedDateTime() {
            const formattedDate = `${selectedDate}.${String(currentMonth + 1).padStart(2, '0')}.${currentYear}`;
            selectedDateTimeElement.textContent = `${formattedDate} ${selectedTime}`;
        }

        // Calendar rendering
        function renderCalendar() {
            monthYearElement.textContent = `${months[currentMonth]} ${currentYear}`;
            
            const daysInMonth = getDaysInMonth(currentMonth, currentYear);
            const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
            
            let calendarHTML = '';
            
            // Empty cells for days before the first day of the month
            for (let i = 0; i < firstDay; i++) {
                calendarHTML += '<div class="day-button" style="visibility: hidden;"></div>';
            }
            
            // Days of the month
            for (let day = 1; day <= daysInMonth; day++) {
                const isSelected = selectedDate === day ? 'selected' : '';
                calendarHTML += `<button class="day-button ${isSelected}" data-day="${day}">${day}</button>`;
            }
            
            calendarDaysElement.innerHTML = calendarHTML;
            
            // Add event listeners to day buttons
            const dayButtons = document.querySelectorAll('.day-button[data-day]');
            dayButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove selected class from all day buttons
                    dayButtons.forEach(btn => btn.classList.remove('selected'));
                    
                    // Add selected class to clicked button
                    this.classList.add('selected');
                    
                    // Update selected date
                    selectedDate = parseInt(this.dataset.day);
                    updateSelectedDateTime();
                });
            });
        }

        // Month navigation
        function navigateMonth(direction) {
            if (direction === 'prev') {
                if (currentMonth === 0) {
                    currentMonth = 11;
                    currentYear--;
                } else {
                    currentMonth--;
                }
            } else {
                if (currentMonth === 11) {
                    currentMonth = 0;
                    currentYear++;
                } else {
                    currentMonth++;
                }
            }
            renderCalendar();
            updateSelectedDateTime();
        }

        // Time slot selection
        function initTimeSlots() {
            const timeSlots = document.querySelectorAll('.time-slot');
            
            timeSlots.forEach(slot => {
                slot.addEventListener('click', function() {
                    // Remove selected class from all time slots
                    timeSlots.forEach(s => s.classList.remove('selected'));
                    
                    // Add selected class to clicked slot
                    this.classList.add('selected');
                    
                    // Update selected time
                    selectedTime = this.dataset.time;
                    updateSelectedDateTime();
                });
            });
        }

        // Notification toggle
        function initNotificationToggle() {
            notificationToggle.addEventListener('click', function() {
                notificationEnabled = !notificationEnabled;
                
                if (notificationEnabled) {
                    this.classList.remove('inactive');
                    this.classList.add('active');
                } else {
                    this.classList.remove('active');
                    this.classList.add('inactive');
                }
            });
        }

        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            renderCalendar();
            updateSelectedDateTime();
            initTimeSlots();
            initNotificationToggle();
            
            // Add event listeners for month navigation
            prevMonthBtn.addEventListener('click', () => navigateMonth('prev'));
            nextMonthBtn.addEventListener('click', () => navigateMonth('next'));
            
            // Add event listeners for action buttons
            document.querySelector('.btn-back').addEventListener('click', function() {
                console.log('Back button clicked');
                // Add your back functionality here
            });
            
            document.querySelector('.btn-next').addEventListener('click', function() {
                console.log('Next Step button clicked');
                console.log('Selected Date:', selectedDate);
                console.log('Selected Month:', currentMonth + 1);
                console.log('Selected Year:', currentYear);
                console.log('Selected Time:', selectedTime);
                console.log('Notifications Enabled:', notificationEnabled);
                // Add your next step functionality here
            });
        });