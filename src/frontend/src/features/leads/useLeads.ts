import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import type { Lead, CallUpdate, MedicalReportUpdate, WebinarTrackingUpdate, ConsultancyBookingUpdate } from '@/backend';

export function useLeads() {
  const { actor, isFetching } = useActor();

  return useQuery<Lead[]>({
    queryKey: ['leads'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateLead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      fullName,
      mobileNumber,
      email,
      city,
    }: {
      fullName: string;
      mobileNumber: string;
      email: string;
      city: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createLead(fullName, mobileNumber, email, city);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

export function useUpdateLead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      fullName,
      mobileNumber,
      email,
      city,
    }: {
      id: bigint;
      fullName: string;
      mobileNumber: string;
      email: string;
      city: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateLead({
        leadId: id,
        fullName,
        mobileNumber,
        email,
        city,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

export function useUpdateCallFields() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (callUpdate: CallUpdate) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateAllCallFields(callUpdate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

export function useUpdateMedicalReport() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (medicalUpdate: MedicalReportUpdate) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateMedicalReport(medicalUpdate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

export function useUpdateWebinarTracking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (webinarUpdate: WebinarTrackingUpdate) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateWebinarTracking(webinarUpdate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

export function useUpdateConsultancyBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookingUpdate: ConsultancyBookingUpdate) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateConsultancyBooking(bookingUpdate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}
