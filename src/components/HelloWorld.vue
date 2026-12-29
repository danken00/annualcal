<template>
    <table class="calendar-table">
        <thead>
        <tr>
            <th class="monthName"></th>
            <th class="dayNumber text-center">M</th>
            <th class="dayNumber text-center">T</th>
            <th class="dayNumber text-center">W</th>
            <th class="dayNumber text-center">T</th>
            <th class="dayNumber text-center">F</th>
            <th class="dayNumber text-center">S</th>
            <th class="dayNumber text-center">S</th>
            <th class="dayNumber text-center"></th>
        </tr>
        <tr v-for="(week, index) in weeks" :key="index">
            <th :class="getWeekBorders(week)" class="monthName">
                {{ week.firstFullWeekOfMonth ? week.monthName : '' }}
            </th>
            <template v-for="day in week.weekData" :key="day">
                <td :class="getDayBorders(day, week, events)">
                    <!--                    {{ day.dateObject.format('D') }}-->
                    <DayCell :events="getDayEvents(day, events)" :day="day"></DayCell>
                </td>
            </template>
            <td class="event-name">
                <template v-for="event in getWeekEvents(week.weekData, events) ">
                  {{
                    event.name
                    }}
                </template>
            </td>
        </tr>
        </thead>
    </table>
</template>

<script>
import dayjs from 'dayjs'
import DayCell from './DayCell.vue'

const isBetween = require('dayjs/plugin/isBetween');
dayjs.extend(isBetween)

const colour = '#a7bed3';
const sprintColour = '#D4A7CB';

export default {
    name: 'HelloWorld',
    components: {
        DayCell
    },
    data() {
        return {
            weeks: {},
            events: [
              {
                'id': 1,
                'name': 'Today',
                'location': 'Private Garden Le Praz',
                'startDate': dayjs('2026-05-13'),
                'endDate': dayjs('2026-05-13'),
                'colour': sprintColour
              },
                {
                'id': 1,
                'name': 'Hungary/France',
                'location': 'Private Garden Le Praz',
                'startDate': dayjs('2026-06-20'),
                'endDate': dayjs('2026-07-13'),
                'colour': colour
            }
            // , {
            //     'id': 2,
            //     'name': 'China 🏎️',
            //     'location': 'The Seven Residence',
            //     'startDate': dayjs('2026-03-13'),
            //     'endDate': dayjs('2026-03-15'),
            //     'colour': sprintColour
            // }, {
            //     'id': 3,
            //     'name': 'Japan',
            //     'location': 'Residence Diaz',
            //     'startDate': dayjs('2026-03-27'),
            //     'endDate': dayjs('2026-03-29'),
            //     'colour': colour
            // }, {
            //     'id': 4,
            //     'name': 'Bahrain',
            //     'location': 'Idea Hotel AIRPORT',
            //     'startDate': dayjs('2026-04-10'),
            //     'endDate': dayjs('2026-04-12'),
            //     'colour': colour
            // }, {
            //     'id': 5,
            //     'name': 'Saudi Arabia',
            //     'location': 'Hilto Garden Inn',
            //     'startDate': dayjs('2026-04-17'),
            //     'endDate': dayjs('2026-04-19'),
            //     'colour': colour
            // }, {
            //     'id': 6,
            //     'name': 'United States (Miami) 🏎️',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-05-01'),
            //     'endDate': dayjs('2026-05-03'),
            //     'colour': sprintColour
            // }, {
            //     'id': 7,
            //     'name': 'Canada',
            //     'location': 'Dormero 🏎️',
            //     'startDate': dayjs('2026-05-22'),
            //     'endDate': dayjs('2026-05-24'),
            //     'colour': sprintColour
            // }, {
            //     'id': 8,
            //     'name': 'Monaco',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-06-05'),
            //     'endDate': dayjs('2026-06-07'),
            //     'colour': colour
            // }, {
            //     'id': 9,
            //     'name': 'Spain (Barcelona)',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-06-12'),
            //     'endDate': dayjs('2026-06-14'),
            //     'colour': colour
            // }, {
            //     'id': 10,
            //     'name': 'Austria',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-06-26'),
            //     'endDate': dayjs('2026-06-28'),
            //     'colour': colour
            // }, {
            //     'id': 11,
            //     'name': 'Silverstone 🏎️',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-07-03'),
            //     'endDate': dayjs('2026-07-05'),
            //     'colour': sprintColour
            // }, {
            //     'id': 12,
            //     'name': 'Belgium',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-07-17'),
            //     'endDate': dayjs('2026-07-19'),
            //     'colour': colour
            // }, {
            //     'id': 13,
            //     'name': 'Hungary',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-07-24'),
            //     'endDate': dayjs('2026-07-26'),
            //     'colour': colour
            // }, {
            //     'id': 14,
            //     'name': 'Netherlands 🏎️',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-08-21'),
            //     'endDate': dayjs('2026-08-23'),
            //     'colour': sprintColour
            // }, {
            //     'id': 15,
            //     'name': 'Italy',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-09-04'),
            //     'endDate': dayjs('2026-09-06'),
            //     'colour': colour
            // }, {
            //     'id': 16,
            //     'name': 'Spain',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-09-11'),
            //     'endDate': dayjs('2026-09-13'),
            //     'colour': colour
            // }, {
            //     'id': 17,
            //     'name': 'Azerbaijan',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-09-24'),
            //     'endDate': dayjs('2026-09-26'),
            //     'colour': colour
            // }, {
            //     'id': 18,
            //     'name': 'Sinagpore 🏎️',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-10-09'),
            //     'endDate': dayjs('2026-10-11'),
            //     'colour': sprintColour
            // }, {
            //     'id': 19,
            //     'name': 'United States (Austin)',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-10-23'),
            //     'endDate': dayjs('2026-10-25'),
            //     'colour': colour
            // }, {
            //     'id': 20,
            //     'name': 'Mexico',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-10-30'),
            //     'endDate': dayjs('2026-11-01'),
            //     'colour': colour
            // }, {
            //     'id': 21,
            //     'name': 'Brazil',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-11-06'),
            //     'endDate': dayjs('2026-11-08'),
            //     'colour': colour
            // }, {
            //     'id': 22,
            //     'name': 'United States (Las Vegas)',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-11-19'),
            //     'endDate': dayjs('2026-11-21'),
            //     'colour': colour
            // }, {
            //     'id': 23,
            //     'name': 'Qatar',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-11-27'),
            //     'endDate': dayjs('2026-11-29'),
            //     'colour': colour
            // }, {
            //     'id': 24,
            //     'name': 'Abu Dhabi',
            //     'location': 'Dormero',
            //     'startDate': dayjs('2026-12-04'),
            //     'endDate': dayjs('2026-12-06'),
            //     'colour': colour
            // }
            ]
        }
    },
    created() {
        this.generateCalendar(2026)
    },
    methods: {
        getWeekBorders(week) {
            const borderTop = week.firstFullWeekOfMonth;
            return ['border-dark', borderTop ? 'border-top' : null]
        },
        getDayBorders(day, week) {
            const borderStart = day.dateObject.date() == 1 && day.dateObject.day() != 1;
            const borderTop = week.monthChangeWeek && day.dateObject.date() <= 7;
            const borderBottom = week.monthChangeWeek && day.dateObject.date() >= 20;

            return ['border-dark', borderTop ? 'border-top' : null, borderBottom ? 'border-bottom' : null, borderStart ? 'border-start' : null]
        },
        getDayEvents(day, events) {
            const eventsForDay = [];

            events.forEach((calendarEvent) => {
                if (day.dateObject.isBetween(calendarEvent.startDate, calendarEvent.endDate, 'day', '[]')) {
                    eventsForDay.push(calendarEvent);
                }
            });

            return eventsForDay;
        },
        getWeekEvents(weekData, events) {
            const firstDayOfWeek = weekData[0].dateObject;
            const lastDayOfWeek = weekData[weekData.length - 1].dateObject;
            const eventsForWeek = [];

            events.forEach((calendarEvent) => {
                const startDateThisWeek = calendarEvent.startDate.isBetween(firstDayOfWeek, lastDayOfWeek, 'day', '[]');
                const endDateThisWeek = calendarEvent.endDate.isBetween(firstDayOfWeek, lastDayOfWeek, 'day', '[]');
                if (startDateThisWeek || endDateThisWeek) {
                    eventsForWeek.push(calendarEvent);
                }
            });

            return eventsForWeek;
        },
        generateCalendar(year) {
            let targetYear = year != null ? year : dayjs().year()
            let currentDay = dayjs(targetYear + '-01-01')
            let lastDayOfYear = dayjs(targetYear + '-12-31')
            let previousMonth = -1
            let currentWeek = []
            let weekCounter = 1;
            let firstFullWeekOfMonth = false;
            let firstDayOfTheYear = currentDay.day();

            if (firstDayOfTheYear === 0) {
                firstDayOfTheYear = 7;
            }

            if (firstDayOfTheYear > 1) {
                let iPlaceholderDayCounter = firstDayOfTheYear;

                while (iPlaceholderDayCounter > 1) {
                    const placeholderDay = currentDay.subtract(iPlaceholderDayCounter - 1, 'day');

                    let dayObject = {
                        'dateObject': placeholderDay, 'monthDayNumber': currentDay.format('D')
                    }

                    currentWeek.push(dayObject)
                    iPlaceholderDayCounter = iPlaceholderDayCounter - 1;
                }
            }

            while (currentDay <= lastDayOfYear) {
                let dayObject = {
                    'dateObject': currentDay, 'monthDayNumber': currentDay.format('D')
                }

                currentWeek.push(dayObject)

                if (currentDay.date() == 7) {
                    firstFullWeekOfMonth = true;
                }

                // If Sunday, bump the week
                if (currentDay.day() == 0) {
                    let monthChange = previousMonth != currentDay.month()

                    this.weeks[weekCounter] = {
                        weekData: currentWeek,
                        monthName: currentDay.format('MMMM'),
                        monthChangeWeek: monthChange,
                        firstFullWeekOfMonth: firstFullWeekOfMonth
                    }

                    // Reset the tracker for first full week of month
                    if (firstFullWeekOfMonth) {
                        firstFullWeekOfMonth = false;
                    }

                    previousMonth = currentDay.month()
                    currentWeek = []
                    weekCounter++;
                }

                currentDay = currentDay.add(1, 'day')
            }
        }
    },
    computed: {}
}


</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.monthName {
  width: 130px;
  text-align: left;
  padding-left: 30px;
  color: #777;
  //font-size: 0.8rem;
  font-weight: normal;
}

.dayNumber {
  width: 40px;
}

table {
  td {
    position: relative;
    font-size: 0.9rem;
    padding: 3px 2px;
  }
}

.highlight {
  /*display: inline;*/
  /*padding: .25em 0;*/
  background: #FFC107;
  /*color: #ffffff;*/
  /*box-shadow: .5em 0 0 #FFC107, -.5em 0 0 #FFC107;*/

  background-clip: content-box;

  &.highlight-start {
    border-start-start-radius: 15px;
    border-end-start-radius: 15px;
  }

  &.highlight-end {
    border-start-end-radius: 15px;
    border-end-end-radius: 15px;
  }
}

.event-name {
  width: 300px;
  text-align: left;
  padding-left: 20px;
}

.calendar-table {
    margin: auto;
}
</style>
