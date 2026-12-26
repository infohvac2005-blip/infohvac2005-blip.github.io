;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZDUCT | MEP/HVAC | Duct size from CFM and velocity, inserted as text
(vl-load-com)
(defun c:HZDUCT (/ cfm vel area dia pt)
  (setq cfm (getreal "\nAir flow CFM: ") vel (getreal "\nVelocity fpm: "))
  (if (and cfm vel (> vel 0))
    (progn
      (setq area (/ cfm vel))
      (setq dia (* 12.0 (sqrt (/ (* 4.0 area) pi))))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" ""
        (strcat (rtos cfm 2 0) " CFM - EQ DIA " (rtos dia 2 1) " in")))
      (princ (strcat "\nArea=" (rtos area 2 2) " ft2, eq dia=" (rtos dia 2 1) " in"))))
  (princ))
