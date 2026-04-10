import { useLocation } from "react-router-dom";
import { usePermissions } from "./use-permissions";
import { getActionPermissionsForRoute } from "../utils/route-permissions";

/**
 * Hook to get action permissions for current route
 * Automatically detects module from route and returns CREATE, UPDATE, DELETE permissions
 * 
 * @example
 * const { canCreate, canUpdate, canDelete } = useRoutePermissions();
 * 
 * return (
 *   <div>
 *     {canCreate && <button>Create</button>}
 *     {canUpdate && <button>Edit</button>}
 *     {canDelete && <button>Delete</button>}
 *   </div>
 * );
 */
export function useRoutePermissions() {
  const location = useLocation();
  const { hasPermission } = usePermissions();
  const actionPermissions = getActionPermissionsForRoute(location.pathname);

  if (!actionPermissions) {
    return {
      canCreate: false,
      canUpdate: false,
      canDelete: false,
    };
  }

  return {
    canCreate: hasPermission(actionPermissions.CREATE),
    canUpdate: hasPermission(actionPermissions.UPDATE),
    canDelete: hasPermission(actionPermissions.DELETE),
  };
}

