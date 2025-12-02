import type { Schema, Struct } from '@strapi/strapi';

export interface EventEvents extends Struct.ComponentSchema {
  collectionName: 'components_event_events';
  info: {
    displayName: 'Events';
    icon: 'cursor';
  };
  attributes: {
    date: Schema.Attribute.DateTime;
    description: Schema.Attribute.Text;
    header: Schema.Attribute.String;
    preview: Schema.Attribute.Media<'images'>;
  };
}

export interface WorkScheduleWorkSchedule extends Struct.ComponentSchema {
  collectionName: 'components_work_schedule_work_schedules';
  info: {
    displayName: 'Work Schedule';
    icon: 'link';
  };
  attributes: {
    close: Schema.Attribute.Time;
    open: Schema.Attribute.Time;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'event.events': EventEvents;
      'work-schedule.work-schedule': WorkScheduleWorkSchedule;
    }
  }
}
