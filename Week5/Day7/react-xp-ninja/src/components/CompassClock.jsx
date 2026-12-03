import React, { Component } from 'react';
import './CompassClock.css';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

class CompassClock extends Component {
  constructor(props) {
    super(props);
    const now = new Date();
    this.state = {
      year: now.getFullYear(),
      month: now.getMonth(),       // 0 - 11
      weekDay: now.getDay(),       // 0 - 6
      day: now.getDate(),          // 1 - 31
      hour: now.getHours(),        // 0 - 23
      minute: now.getMinutes(),    // 0 - 59
      second: now.getSeconds()     // 0 - 59
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      const now = new Date();
      this.setState({
        year: now.getFullYear(),
        month: now.getMonth(),
        weekDay: now.getDay(),
        day: now.getDate(),
        hour: now.getHours(),
        minute: now.getMinutes(),
        second: now.getSeconds()
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  renderRing(items, activeIndex, radius) {
    const stepAngle = 360 / items.length;
    const ringRotation = -activeIndex * stepAngle;

    return (
      <div
        className="ring"
        style={{ transform: `rotate(${ringRotation}deg)` }}
      >
        {items.map((label, idx) => {
          const itemAngle = idx * stepAngle;
          const isActive = idx === activeIndex;

          return (
            <div
              key={label}
              className={`ring-item ${isActive ? 'active' : ''}`}
              style={{
                transform: `rotate(${itemAngle}deg) translateX(${radius}px)`
              }}
            >
              {label}
            </div>
          );
        })}
      </div>
    );
  }

  render() {
    const { year, month, weekDay, day, hour, minute, second } = this.state;

    // Nombre exact de jours dans le mois courant
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Tableaux des 6 anneaux concentriques (du centre vers l'extérieur)
    const monthsList = Array.from({ length: 12 }, (_, i) => `${i + 1} month`);
    const weekDaysList = Array.from({ length: 7 }, (_, i) => `week ${i + 1}`);
    const daysList = Array.from({ length: daysInMonth }, (_, i) => `${i + 1} day`);
    const hoursList = Array.from({ length: 24 }, (_, i) => `${i + 1} hr`);
    const minutesList = Array.from({ length: 60 }, (_, i) => `${i + 1} min`);
    const secondsList = Array.from({ length: 60 }, (_, i) => `${i + 1} sec`);

    // Conversion des index actifs (en gérant minuit = 24 hr et 0 min/sec = 60 min/sec)
    const activeMonthIdx = month;
    const activeWeekIdx = weekDay === 0 ? 6 : weekDay - 1;
    const activeDayIdx = day - 1;
    const activeHourIdx = hour === 0 ? 23 : hour - 1;
    const activeMinuteIdx = minute === 0 ? 59 : minute - 1;
    const activeSecondIdx = second === 0 ? 59 : second - 1;

    return (
      <div className="compass-wrapper">
        {/* Année en haut à gauche */}
        <div className="year-display">
          {year} <span>/ Year</span>
        </div>

        {/* Boussole centrée */}
        <div className="clock-center">
          {this.renderRing(monthsList, activeMonthIdx, 55)}
          {this.renderRing(weekDaysList, activeWeekIdx, 130)}
          {this.renderRing(daysList, activeDayIdx, 195)}
          {this.renderRing(hoursList, activeHourIdx, 255)}
          {this.renderRing(minutesList, activeMinuteIdx, 310)}
          {this.renderRing(secondsList, activeSecondIdx, 370)}
        </div>

        {/* Mois abrégé en bas à droite */}
        <div className="month-bottom-right">
          {MONTH_NAMES[month]}
        </div>
      </div>
    );
  }
}

export default CompassClock;