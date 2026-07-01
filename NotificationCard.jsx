import { logger } from "../../../logging-middleware";

import { Card, CardContent, Typography, Chip, Stack, Box } from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const typeColors = {
  Event: "info",
  Result: "success",
  Placement: "warning",
};

export function NotificationCard({ notification, isNew, onView }) {
  return (
    <Card
      onClick={() => {
        logger.info("ui", "Notification viewed", { id: notification.id });
        onView(notification.id);
      }}
    >
      <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="subtitle1" fontWeight={isNew ? 600 : 400}>
              {notification.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {notification.message || notification.description}
            </Typography>
          </Box>
          {isNew && <FiberManualRecordIcon color="primary" sx={{ fontSize: 12, mt: 0.5 }} />}
        </Stack>
        <Stack direction="row" spacing={1} mt={1}>
          <Chip
            size="small"
            label={notification.notification_type || notification.type}
            color={typeColors[notification.notification_type || notification.type] || "default"}
          />
          {notification.created_at && (
            <Typography variant="caption" color="text.secondary" alignSelf="center">
              {new Date(notification.created_at).toLocaleString()}
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}