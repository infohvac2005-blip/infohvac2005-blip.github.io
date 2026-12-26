;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZSPR | Fire | Measure distance between two sprinklers
(vl-load-com)
(defun c:HZSPR (/ p1 p2 d pt)
  (setq p1 (getpoint "\nFirst sprinkler: ") p2 (getpoint "\nSecond sprinkler: "))
  (if (and p1 p2)
    (progn
      (setq d (distance p1 p2))
      (setq pt (getpoint "\nText point: "))
      (if pt (command "_.TEXT" pt "" "" (strcat "SPR SPACING " (rtos d 2 2))))
      (princ (strcat "\nSpacing = " (rtos d 2 3) " drawing units. Verify against NFPA/project."))))
  (princ))
