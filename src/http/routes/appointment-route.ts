import type { FastifyPluginOptions } from "fastify";
import {
  createAppointment,
  getAppointmentById,
  getAppointmentsOpenApi,
} from "../openapi/appointments.schema";
import type { FastifyZodType } from "../server";

async function appointmentRoutes(
  serverInstance: FastifyZodType,
  options: FastifyPluginOptions,
) {
  serverInstance.get(
    "/appointments",
    {
      schema: {
        ...getAppointmentsOpenApi,
      },
      preHandler: serverInstance.auth([serverInstance.verifyToken]),
    },
    async (req, replay) => {
      const getAppointmentsUseCase = req.diScope.resolve(
        "getAppointmentsUseCase",
      );
      const result = await getAppointmentsUseCase.find({
        userId: req.user,
        date: req.query.date,
        storeId: req.query.storeId,
      });
      return replay.send(result);
    },
  );

  serverInstance.post(
    "/appointments",
    {
      schema: { ...createAppointment },
    },
    async (req, replay) => {
      const createAppointmentUseCase = req.diScope.resolve(
        "createAppointmentUseCase",
      );
      const { id, clientName, clientPhone, createdAt, scheduledAt } =
        await createAppointmentUseCase.create(req.body);
      return replay.status(201).send({
        id,
        clientName,
        clientPhone,
        createdAt,
        scheduledAt,
      });
    },
  );

  serverInstance.get(
    "/appointments/:id",
    {
      schema: { ...getAppointmentById },
    },
    async (req, replay) => {
      const getAppointmentById = req.diScope.resolve("getAppointmentById");
      const data = await getAppointmentById.findById(req.params.id);
      const { clientName, clientPhone } = data;
      const formatedClientName =
        clientName.substring(0, 2) +
        clientName.substring(2).replace(/\w/g, "*");
      const formatedClientPhone =
        clientPhone.substring(0, clientPhone.length - 2).replace(/\w/g, "*") +
        clientPhone.substring(clientPhone.length - 2);
      return replay.status(200).send({
        ...data,
        clientName: formatedClientName,
        clientPhone: formatedClientPhone,
      });
    },
  );
}

export default appointmentRoutes;
