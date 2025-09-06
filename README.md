Campus Event Management – Assignment

Project Understanding

This project is about creating a basic event reporting system for a campus event platform. The idea is simple:
1. College staff (admins) can create events like hackathons, workshops, seminars, and fests.
2. Students can browse the events, register for them, mark their attendance, and share feedback after the event.

Features Implemented

1. Event creation by admins.
2. Student registration for events.
3. Attendance marking for registered students.
4. Feedback collection with ratings from 1 to 5.
5. Reports that include:
        *Total registrations per event
        *Attendance percentage per event
        *Average feedback score
        *Event popularity (based on registrations)
        *Student participation (how many events a student attended)
        *Bonus: Top three most active students

Database and Assumptions

1. I used SQLite to keep things simple.
2. Each college can have multiple students and     multiple events. Event IDs are unique within each college.
3. Duplicate registrations are prevented.
4. If a student does not give feedback, that entry is skipped while calculating averages.

Setup Instructions

1. Clone the repository:

        git clone <repo-link>
        cd campus-event-management


2. Install dependencies:

        npm i


3. Start the development server:

        npm run dev


4. Database setup:

        A sample SQLite file is included.
        Run the sample queries to generate reports.

Sample Reports

1. Event Popularity Report – events sorted by number of registrations.
2. Student Participation Report – number of events attended by each student.
3. Top Three Students – most active students across events.

Notes and Learnings

1. I kept the design straightforward and easy to understand so it can be scaled later if needed.
2. I used AI tools for brainstorming ideas, but all the final decisions, code, and this documentation are written in my own words.
3. The focus was on correctness, clarity, and keeping the solution clean rather than over-complicated.

Conclusion

This project gave me good practice in breaking down a problem into smaller tasks, designing a database, writing APIs, and preparing useful reports. It helped me learn how to approach a real-world scenario with a clear and practical solution.