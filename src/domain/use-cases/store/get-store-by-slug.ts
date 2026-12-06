import { UTCDate } from "@date-fns/utc";
import { EntityNotFound } from "@src/domain/errors/entity-not-found";
import type { Store, StorePeriod } from "@src/domain/models/store";
import type { AppointmentRepository } from "@src/domain/repository/appointment-repository";
import type { StoreRepository } from "@src/domain/repository/store-repository";
import {
  eachMinuteOfInterval,
  format,
  isBefore,
  isEqual,
  parse,
  sub,
} from "date-fns";

type StoreSlug = Omit<Store, "configurations"> & {
  periods: StorePeriod[];
};

export interface GetStoreBySlugUseCase {
  find(slug: string, date: Date): Promise<StoreSlug>;
}

interface GetStoreBySlugUseCaseImplProps {
  storeRepository: StoreRepository;
  appointmentRepository: AppointmentRepository;
}

export class GetStoreBySlugUseCaseImpl implements GetStoreBySlugUseCase {
  private storeRepository: StoreRepository;
  private appointmentRepository: AppointmentRepository;

  constructor({
    storeRepository,
    appointmentRepository,
  }: GetStoreBySlugUseCaseImplProps) {
    this.storeRepository = storeRepository;
    this.appointmentRepository = appointmentRepository;
  }

  async find(slug: string, date: Date): Promise<StoreSlug> {
    const name = slug.replaceAll("-", " ");
    const existsStore =
      await this.storeRepository.findByNameIgnoreSensitive(name);

    if (!existsStore) {
      throw new EntityNotFound("Store not found");
    }

    const inputUTC = new UTCDate(date);

    const dayOfWeek = format(inputUTC, "EEEE").toUpperCase();

    const times = existsStore.configurations?.filter(
      (item) => item.day.toString() === dayOfWeek,
    );

    const appointments = await this.appointmentRepository.findByStoreIdAndDate(
      existsStore.id,
      inputUTC,
    );

    console.log(times);

    const periods: StorePeriod[] = times!
      .flatMap((item) => {
        const startDate = parse(item.startHour, "HH:mm", inputUTC);
        const endDate = sub(parse(item.endHour, "HH:mm", inputUTC), {
          minutes: existsStore.scheduleDuration,
        });
        return eachMinuteOfInterval(
          { start: startDate, end: endDate },
          { step: existsStore.scheduleDuration },
        );
      })
      .map((date) => {
        console.log(date);
        const isScheduled = appointments.some((appointment) =>
          isEqual(appointment.scheduledAt, date),
        );
        console.log("date" + date);
        console.log("new UTCDate() " + new UTCDate());
        console.log("isScheduled " + isScheduled);

        console.log("isBefore " + isBefore(date, new UTCDate()));
        return {
          date,
          available: !isScheduled && !isBefore(date, new UTCDate()),
        };
      });
    console.log(periods);
    const { configurations, ...restStore } = existsStore;
    return {
      ...restStore,
      periods,
    };
  }
}
