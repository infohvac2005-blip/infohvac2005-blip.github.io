;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZCFM | MEP/HVAC | CFM from duct width/height (inch) and velocity
(vl-load-com)
(defun c:HZCFM (/ w h vel cfm pt)
  (setq w (getreal "\nDuct width inch: ") h (getreal "\nDuct height inch: ")
        vel (getreal "\nVelocity fpm: "))
  (if (and w h vel)
    (progn
      (setq cfm (* (/ (* w h) 144.0) vel))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" "" (strcat (rtos cfm 2 0) " CFM")))
      (princ (strcat "\nCFM = " (rtos cfm 2 0)))))
  (princ))
