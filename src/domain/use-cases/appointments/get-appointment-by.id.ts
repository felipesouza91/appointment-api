import { EntityNotFound } from "@src/domain/errors/entity-not-found";
import type { Appointment } from "@src/domain/models/appointment";
import type { AppointmentRepository } from "@src/domain/repository/appointment-repository";

export interface GetAppointmentById {
  findById(id: string): Promise<Appointment>;
}

type GetAppointmentByIdImplProps = {
  appointmentRepository: AppointmentRepository;
};

export class GetAppointmentByIdImpl implements GetAppointmentById {
  private appointmentRepository: AppointmentRepository;

  constructor({ appointmentRepository }: GetAppointmentByIdImplProps) {
    this.appointmentRepository = appointmentRepository;
  }

  async findById(id: string): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findById(id);
    if (!appointment) throw new EntityNotFound("Appointment not found");
    return appointment;
  }
}
