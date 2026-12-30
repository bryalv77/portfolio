import { useState, useRef, useEffect } from 'react';
import Head from 'next/head';

import { Authenticated } from 'src/components/Authenticated';
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from 'src/content/Applications/Calendar/PageHeader';
import Footer from 'src/components/Footer';
import FullCalendar, { CalendarRef } from '@fullcalendar/react';
import themePlugin from '@fullcalendar/react/themes/classic';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/classic/theme.css';
import '@fullcalendar/react/themes/classic/palette.css';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import interactionPlugin from '@fullcalendar/react/interaction';
import listPlugin from '@fullcalendar/react/list';

import {
  Grid,
  Drawer,
  Box,
  Card,
  Divider,
  useMediaQuery,
  styled,
  useTheme
} from '@mui/material';

import type { View } from 'src/models/calendar';
import { useDispatch, useSelector } from 'src/store';
import { getEvents, updateEvent } from 'src/slices/calendar';

import Actions from 'src/content/Applications/Calendar/Actions';
import EventDrawer from 'src/content/Applications/Calendar/EventDrawer';

// FullCalendar v7 dropped the .fc-* classes: colours go through the theme
// variables, the rest through the *Class options set on <FullCalendar>.
const FullCalendarWrapper = styled(Box)(
  ({ theme }) => `
    padding: ${theme.spacing(3)};
    --fc-classic-primary: ${theme.colors.primary.main};
    --fc-classic-primary-foreground: ${theme.palette.primary.contrastText};
    --fc-classic-border: ${theme.colors.alpha.black[10]};
    --fc-classic-strong-border: ${theme.colors.alpha.black[30]};
    --fc-classic-background: ${theme.colors.alpha.white[100]};
    --fc-classic-foreground: ${theme.colors.alpha.black[100]};
    --fc-classic-muted: ${theme.colors.alpha.black[10]};
    --fc-classic-faint: ${theme.colors.alpha.black[5]};
    --fc-classic-today: ${theme.colors.primary.lighter};
    --fc-classic-highlight: ${theme.colors.alpha.black[10]};

    .cal-day-header {
      background: ${theme.colors.alpha.black[5]};
    }

    .cal-day-header-inner {
      padding: ${theme.spacing(1)};
    }

    .cal-list-day-header {
      background: ${theme.colors.alpha.black[10]};
      color: ${theme.colors.alpha.black[70]};
    }

    .cal-day-top {
      padding: ${theme.spacing(1)};
      font-weight: bold;
    }

    .cal-event {
      padding: ${theme.spacing(0.1)} ${theme.spacing(0.3)};
    }
`
);

function ApplicationsCalendar() {
  const theme = useTheme();

  const calendarRef = useRef<CalendarRef | null>(null);
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();
  const { events } = useSelector((state) => state.calendar);
  const [date, setDate] = useState<Date>(new Date());
  const [view, setView] = useState<View>(mobile ? 'listWeek' : 'dayGridMonth');

  const [drawer, setDrawer] = useState<any>({
    isDrawerOpen: false,
    eId: undefined,
    range: undefined
  });

  const eventChosen =
    drawer.eId && events.find((event) => event.id === drawer.eId);

  const handleDateToday = (): void => {
    const calItem = calendarRef.current;

    if (calItem) {
      const calendar = calItem.getApi();

      calendar.today();
      setDate(calendar.getDate());
    }
  };

  const changeView = (changedView: View): void => {
    const calItem = calendarRef.current;

    if (calItem) {
      const calendar = calItem.getApi();

      calendar.changeView(changedView);
      setView(changedView);
    }
  };

  const handleDatePrev = (): void => {
    const calItem = calendarRef.current;

    if (calItem) {
      const calendar = calItem.getApi();

      calendar.prev();
      setDate(calendar.getDate());
    }
  };

  const handleDateNext = (): void => {
    const calItem = calendarRef.current;

    if (calItem) {
      const calendar = calItem.getApi();

      calendar.next();
      setDate(calendar.getDate());
    }
  };

  const handleAddClick = (): void => {
    setDrawer({
      isDrawerOpen: true
    });
  };

  const handleRangeSelect = (arg: any): void => {
    const calItem = calendarRef.current;

    if (calItem) {
      const calendar = calItem.getApi();

      calendar.unselect();
    }

    setDrawer({
      isDrawerOpen: true,
      range: {
        start: arg.start.getTime(),
        end: arg.end.getTime()
      }
    });
  };

  const handleEventSelect = (arg: any): void => {
    setDrawer({
      isDrawerOpen: true,
      eId: arg.event.id
    });
  };

  const handleEventResize = async ({ event }: any): Promise<void> => {
    try {
      await dispatch(
        updateEvent(event.id, {
          allDay: event.allDay,
          start: event.start.getTime(),
          end: event.end.getTime()
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleEventDrop = async ({ event }: any): Promise<void> => {
    try {
      dispatch(
        updateEvent(event.id, {
          allDay: event.allDay,
          start: event.start.getTime(),
          end: event.end.getTime()
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  const closeDrawer = (): void => {
    setDrawer({
      isDrawerOpen: false
    });
  };

  useEffect(() => {
    dispatch(getEvents());
  }, [dispatch]);

  useEffect(() => {
    const calItem = calendarRef.current;

    if (calItem) {
      const calendar = calItem.getApi();
      const changedView = mobile ? 'listWeek' : 'dayGridMonth';

      calendar.changeView(changedView);
      setView(changedView);
    }
  }, [mobile]);

  return (
    <>
      <Head>
        <title>Calendar - Applications</title>
      </Head>
      <PageTitleWrapper>
        <PageHeader handleCreateEvent={handleAddClick} />
      </PageTitleWrapper>
      <Grid
        container
        direction="row"
        spacing={4}
        sx={{
          justifyContent: 'center',
          alignItems: 'stretch',
          px: 4
        }}
      >
        <Grid size={12}>
          <Card>
            <Box
              sx={{
                p: 3
              }}
            >
              <Actions
                date={date}
                onNext={handleDateNext}
                onPrevious={handleDatePrev}
                onToday={handleDateToday}
                changeView={changeView}
                view={view}
              />
            </Box>
            <Divider />
            <FullCalendarWrapper>
              <FullCalendar
                allDayMaintainDuration
                initialDate={date}
                initialView={view}
                droppable
                editable
                eventDisplay="block"
                eventClick={handleEventSelect}
                eventDrop={handleEventDrop}
                dayMaxEventRows={4}
                eventResizableFromStart
                eventResize={handleEventResize}
                events={events}
                headerToolbar={false}
                height={660}
                ref={calendarRef}
                select={handleRangeSelect}
                selectable
                weekends
                dayHeaderClass="cal-day-header"
                dayHeaderInnerClass="cal-day-header-inner"
                listDayHeaderClass="cal-list-day-header"
                dayCellTopClass="cal-day-top"
                eventClass="cal-event"
                plugins={[
                  themePlugin,
                  dayGridPlugin,
                  timeGridPlugin,
                  interactionPlugin,
                  listPlugin
                ]}
              />
            </FullCalendarWrapper>
          </Card>
        </Grid>
      </Grid>
      <Footer />
      <Drawer
        variant="temporary"
        anchor={theme.direction === 'rtl' ? 'left' : 'right'}
        onClose={closeDrawer}
        open={drawer.isDrawerOpen}
        elevation={9}
      >
        {drawer.isDrawerOpen && (
          <EventDrawer
            event={eventChosen}
            onAddComplete={closeDrawer}
            onCancel={closeDrawer}
            onDeleteComplete={closeDrawer}
            onEditComplete={closeDrawer}
            range={drawer.range}
          />
        )}
      </Drawer>
    </>
  );
}

ApplicationsCalendar.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ApplicationsCalendar;
