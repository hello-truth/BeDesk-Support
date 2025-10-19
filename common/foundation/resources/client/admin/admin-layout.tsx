import {
  AdminSetupAlert,
  useAdminSetupAlerts,
} from '@common/admin/use-admin-setup-alerts';
import {DashboardContent} from '@common/ui/dashboard-layout/dashboard-content';
import {DashboardLayout} from '@common/ui/dashboard-layout/dashboard-layout';
import {DashboardSidenav} from '@common/ui/dashboard-layout/dashboard-sidenav';
import {SectionHelper} from '@common/ui/other/section-helper';
import {ErrorIcon} from '@ui/icons/material/Error';
import {
  setInLocalStorage,
  useLocalStorage,
} from '@ui/utils/hooks/local-storage';
import {Outlet, useMatches} from 'react-router';
import {Fragment} from 'react/jsx-runtime';
import {AdminSidebar} from './admin-sidebar';

export function Component() {
  const matches = useMatches();
  const customDashboardLayout = matches.some(
    m => (m.handle as any)?.customDashboardLayout,
  );
  return (
    <DashboardLayout
      name="admin"
      leftSidenavCanBeCompact
      className="dashboard-layout-with-spacing"
    >
      <DashboardSidenav position="left" size="sm">
        <AdminSidebar />
      </DashboardSidenav>
      {customDashboardLayout ? (
        <Fragment>
          <SetupAlertsList />
          <Outlet />
        </Fragment>
      ) : (
        <DashboardContent isScrollable={true} stableScrollbar={false}>
          <div className="dashboard-rounded-panel">
            <SetupAlertsList />
            <Outlet />
          </div>
        </DashboardContent>
      )}
    </DashboardLayout>
  );
}

function SetupAlertsList() {
  const {data} = useAdminSetupAlerts();
  const [dismissValue] = useLocalStorage<{
    timestamp: number;
  } | null>('admin-setup-alert-dismissed', null);

  // show alert if 1 day passed since last dismiss
  const shouldShowAlert =
    !dismissValue || Date.now() - dismissValue.timestamp > 86400000;

  if (!data?.alerts.length || !shouldShowAlert) {
    return null;
  }

  return (
    <div className="fixed left-24 right-24 top-24 z-10 mx-auto w-max max-w-[calc(100%-48px)] overflow-hidden rounded-panel shadow-md">
      <SetupAlert alert={data.alerts[0]} />
    </div>
  );
}

interface SetupAlertProps {
  alert: AdminSetupAlert;
}
function SetupAlert({alert}: SetupAlertProps) {
  const description = (
    <div dangerouslySetInnerHTML={{__html: alert.description}}></div>
  );
  return (
    <SectionHelper
      leadingIcon={<ErrorIcon size="xs" className="text-danger" />}
      onClose={() => {
        setInLocalStorage('admin-setup-alert-dismissed', {
          timestamp: Date.now(),
        });
      }}
      key={alert.title}
      title={alert.title}
      description={description}
      color="elevated"
    />
  );
}
