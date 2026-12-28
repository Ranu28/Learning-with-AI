param([string]$Json,[string]$Out)
New-Item -ItemType Directory -Force $Out | Out-Null
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.DataReader,Windows.Storage.Streams,ContentType=WindowsRuntime]
$asTask=([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op,$type){ $t=$asTask.MakeGenericMethod($type).Invoke($null,@($op)); $t.Wait(-1) | Out-Null; $t.Result }
$s=New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$s.Voice=[Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object DisplayName -like '*Zira*' | Select-Object -First 1
$s.Options.SpeakingRate=0.95
foreach($v in (Get-Content $Json -Raw -Encoding UTF8 | ConvertFrom-Json)){ $i=0; foreach($b in $v.beats){ $txt=if($b.s){$b.s}else{$b.c}
 $st=Await ($s.SynthesizeTextToStreamAsync($txt)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream]); $r=New-Object Windows.Storage.Streams.DataReader($st.GetInputStreamAt(0)); [void](Await ($r.LoadAsync([uint32]$st.Size)) ([uint32])); $buf=New-Object byte[] $st.Size; $r.ReadBytes($buf); [IO.File]::WriteAllBytes("$Out\$($v.id)-$i.wav",$buf); $i++ } }
"wavs: $((Get-ChildItem $Out -Filter *.wav).Count)"
