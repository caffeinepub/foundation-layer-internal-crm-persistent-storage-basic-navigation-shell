import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import type { UserRole } from '@/backend';

export function useUserRole(email: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<UserRole | null>({
    queryKey: ['userRole', email],
    queryFn: async () => {
      if (!actor || !email) return null;
      return actor.getUserRole(email);
    },
    enabled: !!actor && !isFetching && !!email,
  });
}

export function useSetUserRole() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ email, role }: { email: string; role: UserRole }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.setUserRole(email, role);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['userRole', variables.email] });
    },
  });
}
